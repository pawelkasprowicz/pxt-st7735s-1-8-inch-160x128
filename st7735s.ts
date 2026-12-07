/**
 * ST7735S 1.8 inch 160x128
 * BBC micro:bit V2
 * SRAM 23LC1024
 * Version 0.0.1
 */

enum LCDTarget {
    //% block="screen"
    //% block.loc.pl="ekran"
    Screen = 0,

    //% block="memory 1"
    //% block.loc.pl="pamięć 1"
    Memory1 = 1,

    //% block="memory 2"
    //% block.loc.pl="pamięć 2"
    Memory2 = 2,

    //% block="memory 3"
    //% block.loc.pl="pamięć 3"
    Memory3 = 3
}

enum LCDMemory {
    //% block="memory 1"
    //% block.loc.pl="pamięć 1"
    Memory1 = 1,

    //% block="memory 2"
    //% block.loc.pl="pamięć 2"
    Memory2 = 2,

    //% block="memory 3"
    //% block.loc.pl="pamięć 3"
    Memory3 = 3
}

enum LCDTransparency {
    //% block="none"
    //% block.loc.pl="brak"
    None = 0,

    //% block="enabled"
    //% block.loc.pl="włączona"
    Enabled = 1
}

enum LCDPixelAction {
    //% block="show"
    //% block.loc.pl="wyświetl"
    Show = 0,

    //% block="turn off"
    //% block.loc.pl="wygaś"
    Off = 1,

    //% block="transparent"
    //% block.loc.pl="przezroczysty"
    Transparent = 2,

    //% block="restore background"
    //% block.loc.pl="przywróć tło"
    Restore = 3
}

enum LCDPreviousObject {
    //% block="restore background"
    //% block.loc.pl="przywróć tło"
    Restore = 0,

    //% block="turn off"
    //% block.loc.pl="wygaś"
    Off = 1,

    //% block="leave"
    //% block.loc.pl="pozostaw"
    Leave = 2
}

enum LCDSPISpeed {
    //% block="1 MHz"
    MHz1 = 1000000,

    //% block="2 MHz"
    MHz2 = 2000000,

    //% block="4 MHz"
    MHz4 = 4000000,

    //% block="8 MHz"
    MHz8 = 8000000,

    //% block="16 MHz"
    MHz16 = 16000000,

    //% block="32 MHz"
    MHz32 = 32000000
}

enum LCDColor {
    //% block="black"
    //% block.loc.pl="czarny"
    Black = 0x000000,

    //% block="white"
    //% block.loc.pl="biały"
    White = 0xFFFFFF,

    //% block="red"
    //% block.loc.pl="czerwony"
    Red = 0xFF0000,

    //% block="green"
    //% block.loc.pl="zielony"
    Green = 0x00FF00,

    //% block="blue"
    //% block.loc.pl="niebieski"
    Blue = 0x0000FF,

    //% block="yellow"
    //% block.loc.pl="żółty"
    Yellow = 0xFFFF00,

    //% block="cyan"
    //% block.loc.pl="turkusowy"
    Cyan = 0x00FFFF,

    //% block="magenta"
    //% block.loc.pl="purpurowy"
    Magenta = 0xFF00FF,

    //% block="orange"
    //% block.loc.pl="pomarańczowy"
    Orange = 0xFF8000,

    //% block="gray"
    //% block.loc.pl="szary"
    Gray = 0x808080
}


//% color=#1676B8 icon="\uf108"
//% block="LCD 1.8 160x128 ST7735S"
//% groups='["Basic", "Pixels", "Memory", "Colors", "Advanced"]'
namespace LCD18 {

    // ========================================
    // HARDWARE
    // ========================================

    const W = 160
    const H = 128

    const FRAME = 40960
    const MASK = 2560
    const MASK_BASE = 122880

    const CHUNK = 4096

    const LCD_CS = DigitalPin.P16
    const LCD_DC = DigitalPin.P12
    const LCD_RST = DigitalPin.P8

    const RAM_CS = DigitalPin.P2

    const MOSI = DigitalPin.P15
    const MISO = DigitalPin.P14
    const SCK = DigitalPin.P13

    let spiHz = 16000000

    let initialized = false

    let backgroundMemory = LCDMemory.Memory1

    let fillBuf: Buffer
    let readBuf: Buffer
    let dummyBuf: Buffer
    let rxBuf: Buffer

    let pixelBuf: Buffer
    let maskByte: Buffer
    let maskRow: Buffer

    let dirtyX0: number[] = []
    let dirtyY0: number[] = []
    let dirtyX1: number[] = []
    let dirtyY1: number[] = []


    // ========================================
    // SPI
    // ========================================

    function allOff(): void {

        pins.digitalWritePin(LCD_CS, 1)
        pins.digitalWritePin(RAM_CS, 1)
    }

    function configureSPI(): void {

        pins.spiFormat(8, 0)
        pins.spiFrequency(spiHz)
    }

    function cmd(value: number): void {

        allOff()

        pins.digitalWritePin(LCD_DC, 0)
        pins.digitalWritePin(LCD_CS, 0)

        pins.spiWrite(value)

        pins.digitalWritePin(LCD_CS, 1)
    }

    function dat(value: number): void {

        allOff()

        pins.digitalWritePin(LCD_DC, 1)
        pins.digitalWritePin(LCD_CS, 0)

        pins.spiWrite(value)

        pins.digitalWritePin(LCD_CS, 1)
    }


    // ========================================
    // LCD COMMUNICATION
    // ========================================

    function window(
        x: number,
        y: number,
        w: number,
        h: number
    ): void {

        configureSPI()

        cmd(0x2A)

        dat(0)
        dat(x + 1)

        dat(0)
        dat(x + w)

        cmd(0x2B)

        dat(0)
        dat(y + 2)

        dat(0)
        dat(y + h + 1)

        cmd(0x2C)
    }

    function lcdSend(data: Buffer): void {

        configureSPI()
        allOff()

        pins.digitalWritePin(LCD_DC, 1)
        pins.digitalWritePin(LCD_CS, 0)

        if (data.length == CHUNK) {

            pins.spiTransfer(data, rxBuf)

        } else {

            let receive = pins.createBuffer(data.length)

            pins.spiTransfer(data, receive)
        }

        pins.digitalWritePin(LCD_CS, 1)
    }


    // ========================================
    // SRAM COMMUNICATION
    // ========================================

    function ramHeader(
        op: number,
        address: number
    ): void {

        configureSPI()
        allOff()

        pins.digitalWritePin(RAM_CS, 0)

        pins.spiWrite(op)

        pins.spiWrite((address >> 16) & 255)
        pins.spiWrite((address >> 8) & 255)
        pins.spiWrite(address & 255)
    }

    function ramWrite(
        address: number,
        data: Buffer
    ): void {

        ramHeader(0x02, address)

        if (data.length == CHUNK) {

            pins.spiTransfer(data, rxBuf)

        } else {

            let receive = pins.createBuffer(data.length)

            pins.spiTransfer(data, receive)
        }

        pins.digitalWritePin(RAM_CS, 1)
    }

    function ramRead(
        address: number,
        data: Buffer
    ): void {

        ramHeader(0x03, address)

        if (data.length == CHUNK) {

            pins.spiTransfer(dummyBuf, data)

        } else {

            let dummy = pins.createBuffer(data.length)

            pins.spiTransfer(dummy, data)
        }

        pins.digitalWritePin(RAM_CS, 1)
    }


    // ========================================
    // MEMORY ADDRESSES
    // ========================================

    function frameBase(memory: number): number {

        return (memory - 1) * FRAME
    }

    function maskBase(memory: number): number {

        return MASK_BASE + (memory - 1) * MASK
    }

    function pixelAddress(
        memory: number,
        x: number,
        y: number
    ): number {

        return frameBase(memory) + (y * W + x) * 2
    }

    function validMemory(memory: number): boolean {

        return memory >= 1 && memory <= 3
    }

    function validPixel(
        x: number,
        y: number
    ): boolean {

        return x >= 0 && x < W &&
            y >= 0 && y < H
    }


    // ========================================
    // COLOR CONVERSION
    // ========================================

    function rgb565(color: number): number {

        let r = (color >> 16) & 255
        let g = (color >> 8) & 255
        let b = color & 255

        return ((r >> 3) << 11) |
            ((g >> 2) << 5) |
            (b >> 3)
    }

    function rgb888(color: number): number {

        let r = (color >> 11) & 31
        let g = (color >> 5) & 63
        let b = color & 31

        r = (r << 3) | (r >> 2)
        g = (g << 2) | (g >> 4)
        b = (b << 3) | (b >> 2)

        return (r << 16) | (g << 8) | b
    }

    function solidBuffer(
        buf: Buffer,
        color: number
    ): void {

        let hi = (color >> 8) & 255
        let lo = color & 255

        for (let i = 0; i < buf.length; i += 2) {

            buf[i] = hi
            buf[i + 1] = lo
        }
    }

    function sendSolid(
        bytes: number,
        color: number,
        toRam: boolean,
        address: number
    ): void {

        solidBuffer(fillBuf, color)

        while (bytes > 0) {

            let n = Math.min(bytes, CHUNK)

            let data: Buffer

            if (n == CHUNK) {

                data = fillBuf

            } else {

                data = fillBuf.slice(0, n)
            }

            if (toRam) {

                ramWrite(address, data)

            } else {

                lcdSend(data)
            }

            address += n
            bytes -= n
        }
    }


    // ========================================
    // TRANSPARENCY MASKS
    // ========================================

    function fillMask(
        memory: number,
        visible: boolean
    ): void {

        let data = pins.createBuffer(MASK)

        if (visible) {

            data.fill(255)

        } else {

            data.fill(0)
        }

        ramWrite(maskBase(memory), data)
    }

    function setMaskPixel(
        memory: number,
        x: number,
        y: number,
        visible: boolean
    ): void {

        let index = y * W + x

        let address =
            maskBase(memory) + (index >> 3)

        let bit = 1 << (index & 7)

        ramRead(address, maskByte)

        if (visible) {

            maskByte[0] = maskByte[0] | bit

        } else {

            maskByte[0] = maskByte[0] & (255 ^ bit)
        }

        ramWrite(address, maskByte)
    }

    function getMaskPixel(
        memory: number,
        x: number,
        y: number
    ): boolean {

        let index = y * W + x

        let address =
            maskBase(memory) + (index >> 3)

        let bit = 1 << (index & 7)

        ramRead(address, maskByte)

        return (maskByte[0] & bit) != 0
    }


    // ========================================
    // DIRTY AREAS
    // ========================================

    function clearDirty(memory: number): void {

        let i = memory - 1

        dirtyX0[i] = W
        dirtyY0[i] = H

        dirtyX1[i] = -1
        dirtyY1[i] = -1
    }

    function markDirty(
        memory: number,
        x: number,
        y: number,
        w: number,
        h: number
    ): void {

        let i = memory - 1

        dirtyX0[i] = Math.min(dirtyX0[i], x)
        dirtyY0[i] = Math.min(dirtyY0[i], y)

        dirtyX1[i] = Math.max(
            dirtyX1[i],
            x + w - 1
        )

        dirtyY1[i] = Math.max(
            dirtyY1[i],
            y + h - 1
        )
    }


    // ========================================
    // INTERNAL PIXEL OPERATIONS
    // ========================================

    function writePixel565(
        x: number,
        y: number,
        color: number,
        target: number
    ): void {

        if (!validPixel(x, y)) return

        pixelBuf[0] = (color >> 8) & 255
        pixelBuf[1] = color & 255

        if (target == 0) {

            window(x, y, 1, 1)

            lcdSend(pixelBuf)

        } else if (validMemory(target)) {

            ramWrite(
                pixelAddress(target, x, y),
                pixelBuf
            )

            setMaskPixel(target, x, y, true)

            markDirty(target, x, y, 1, 1)
        }
    }

    function readPixel565(
        x: number,
        y: number,
        memory: number
    ): number {

        if (!validPixel(x, y)) return 0
        if (!validMemory(memory)) return 0

        ramRead(
            pixelAddress(memory, x, y),
            pixelBuf
        )

        return (pixelBuf[0] << 8) | pixelBuf[1]
    }


    // ========================================
    // BASIC
    // ========================================

    //% block="initialize display"
    //% block.loc.pl="inicjalizuj wyświetlacz"
    //% group="Basic"
    //% weight=100
    export function initialize(): void {

        initialized = false

        spiHz = 16000000

        fillBuf = pins.createBuffer(CHUNK)
        readBuf = pins.createBuffer(CHUNK)
        dummyBuf = pins.createBuffer(CHUNK)
        rxBuf = pins.createBuffer(CHUNK)

        pixelBuf = pins.createBuffer(2)
        maskByte = pins.createBuffer(1)
        maskRow = pins.createBuffer(20)

        dirtyX0 = [W, W, W]
        dirtyY0 = [H, H, H]

        dirtyX1 = [-1, -1, -1]
        dirtyY1 = [-1, -1, -1]

        allOff()

        pins.spiPins(MOSI, MISO, SCK)

        configureSPI()

        pins.digitalWritePin(LCD_RST, 1)
        basic.pause(10)

        pins.digitalWritePin(LCD_RST, 0)
        basic.pause(20)

        pins.digitalWritePin(LCD_RST, 1)
        basic.pause(120)

        cmd(0x01)
        basic.pause(150)

        cmd(0x11)
        basic.pause(150)

        cmd(0x3A)
        dat(0x05)

        cmd(0x36)
        dat(0xA0)

        cmd(0x29)
        basic.pause(100)

        // SRAM sequential mode

        allOff()

        pins.digitalWritePin(RAM_CS, 0)

        pins.spiWrite(0x01)
        pins.spiWrite(0x40)

        pins.digitalWritePin(RAM_CS, 1)

        backgroundMemory = LCDMemory.Memory1

        initialized = true

        clear(LCDTarget.Screen)

        clear(LCDTarget.Memory1)
        clear(LCDTarget.Memory2)
        clear(LCDTarget.Memory3)

        clearDirty(1)
        clearDirty(2)
        clearDirty(3)
    }

    //% block="clear $target"
    //% block.loc.pl="wyczyść $target"
    //% target.defl=LCDTarget.Screen
    //% group="Basic"
    //% weight=99
    export function clear(target: LCDTarget): void {

        if (!initialized) return

        if (target == LCDTarget.Screen) {

            window(0, 0, W, H)

            sendSolid(FRAME, 0, false, 0)

        } else if (validMemory(target)) {

            sendSolid(
                FRAME,
                0,
                true,
                frameBase(target)
            )

            fillMask(target, false)

            markDirty(target, 0, 0, W, H)
        }
    }

    //% block="fill $target with color $color"
    //% block.loc.pl="wypełnij $target kolorem $color"
    //% color.shadow="colorNumberPicker"
    //% color.defl=0x000000
    //% target.defl=LCDTarget.Screen
    //% group="Basic"
    //% weight=98
    export function fill(
        target: LCDTarget,
        color: number
    ): void {

        if (!initialized) return

        let c = rgb565(color)

        if (target == LCDTarget.Screen) {

            window(0, 0, W, H)

            sendSolid(FRAME, c, false, 0)

        } else if (validMemory(target)) {

            sendSolid(
                FRAME,
                c,
                true,
                frameBase(target)
            )

            fillMask(target, true)

            markDirty(target, 0, 0, W, H)
        }
    }


    // ========================================
    // PIXELS
    // ========================================

    //% block="pixel X $x Y $y color $color action $action to $target"
    //% block.loc.pl="piksel X $x Y $y kolor $color $action w $target"
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% action.defl=LCDPixelAction.Show
    //% target.defl=LCDTarget.Screen
    //% group="Pixels"
    //% weight=100
    export function pixel(
        x: number,
        y: number,
        color: number,
        action: LCDPixelAction,
        target: LCDTarget
    ): void {

        if (!initialized) return

        x = Math.floor(x)
        y = Math.floor(y)

        if (!validPixel(x, y)) return

        if (action == LCDPixelAction.Transparent) {

            if (validMemory(target)) {

                setMaskPixel(target, x, y, false)

                markDirty(target, x, y, 1, 1)
            }

            return
        }

        if (action == LCDPixelAction.Restore) {

            let c = readPixel565(
                x,
                y,
                backgroundMemory
            )

            let visible = getMaskPixel(
                backgroundMemory,
                x,
                y
            )

            writePixel565(x, y, c, target)

            if (validMemory(target)) {

                setMaskPixel(
                    target,
                    x,
                    y,
                    visible
                )
            }

            return
        }

        if (action == LCDPixelAction.Off) {

            color = 0
        }

        writePixel565(
            x,
            y,
            rgb565(color),
            target
        )
    }

    //% block="move pixel from X $x1 Y $y1 to X $x2 Y $y2 color $color previous pixel $previous"
    //% block.loc.pl="przesuń piksel z X $x1 Y $y1 do X $x2 Y $y2 kolor $color poprzedni piksel $previous"
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% previous.defl=LCDPreviousObject.Restore
    //% x1.defl=10 y1.defl=10
    //% x2.defl=11 y2.defl=10
    //% inlineInputMode=external
    //% group="Pixels"
    //% weight=99
    export function movePixel(
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        color: number,
        previous: LCDPreviousObject
    ): void {

        if (!initialized) return

        x1 = Math.floor(x1)
        y1 = Math.floor(y1)

        x2 = Math.floor(x2)
        y2 = Math.floor(y2)

        if (previous == LCDPreviousObject.Restore) {

            restorePixel(x1, y1)

        } else if (previous == LCDPreviousObject.Off) {

            writePixel565(x1, y1, 0, 0)
        }

        writePixel565(
            x2,
            y2,
            rgb565(color),
            0
        )
    }

    //% block="restore background pixel X $x Y $y"
    //% block.loc.pl="przywróć tło piksela X $x Y $y"
    //% group="Pixels"
    //% weight=98
    export function restorePixel(
        x: number,
        y: number
    ): void {

        if (!initialized) return

        x = Math.floor(x)
        y = Math.floor(y)

        if (!validPixel(x, y)) return

        let c = readPixel565(
            x,
            y,
            backgroundMemory
        )

        writePixel565(x, y, c, 0)
    }

    //% block="pixel color X $x Y $y from $memory"
    //% block.loc.pl="kolor piksela X $x Y $y z $memory"
    //% group="Pixels"
    //% weight=97
    export function readPixel(
        x: number,
        y: number,
        memory: LCDMemory
    ): number {

        if (!initialized) return 0

        x = Math.floor(x)
        y = Math.floor(y)

        return rgb888(
            readPixel565(x, y, memory)
        )
    }

    //% block="pixel X $x Y $y in $memory is transparent"
    //% block.loc.pl="piksel X $x Y $y w $memory jest przezroczysty"
    //% group="Pixels"
    //% weight=96
    export function isTransparent(
        x: number,
        y: number,
        memory: LCDMemory
    ): boolean {

        if (!initialized) return true

        x = Math.floor(x)
        y = Math.floor(y)

        if (!validPixel(x, y)) return true
        if (!validMemory(memory)) return true

        return !getMaskPixel(memory, x, y)
    }


    // ========================================
    // MEMORY DISPLAY
    // ========================================

    //% block="display $memory transparency $transparency"
    //% block.loc.pl="wyświetl $memory przezroczystość $transparency"
    //% transparency.defl=LCDTransparency.None
    //% group="Memory"
    //% weight=100
    export function showMemory(
        memory: LCDMemory,
        transparency: LCDTransparency
    ): void {

        if (!initialized) return
        if (!validMemory(memory)) return

        if (transparency == LCDTransparency.None) {

            window(0, 0, W, H)

            for (
                let offset = 0;
                offset < FRAME;
                offset += CHUNK
            ) {

                ramRead(
                    frameBase(memory) + offset,
                    readBuf
                )

                lcdSend(readBuf)
            }

        } else {

            showArea(
                memory,
                0,
                0,
                W,
                H,
                0,
                0,
                transparency
            )
        }

        clearDirty(memory)
    }

    //% block="display area from $memory source X $x Y $y width $width height $height position X $dx Y $dy transparency $transparency"
    //% block.loc.pl="wyświetl fragment $memory źródło X $x Y $y szerokość $width wysokość $height pozycja X $dx Y $dy przezroczystość $transparency"
    //% width.defl=20 height.defl=20
    //% dx.defl=80 dy.defl=64
    //% transparency.defl=LCDTransparency.None
    //% inlineInputMode=external
    //% group="Memory"
    //% weight=99
    export function showArea(
        memory: LCDMemory,
        x: number,
        y: number,
        width: number,
        height: number,
        dx: number,
        dy: number,
        transparency: LCDTransparency
    ): void {

        if (!initialized) return
        if (!validMemory(memory)) return

        x = Math.floor(x)
        y = Math.floor(y)

        dx = Math.floor(dx)
        dy = Math.floor(dy)

        width = Math.floor(width)
        height = Math.floor(height)

        // MakeCode: Math.max accepts two arguments

        let left = Math.max(
            0,
            Math.max(-x, -dx)
        )

        let top = Math.max(
            0,
            Math.max(-y, -dy)
        )

        x += left
        dx += left

        y += top
        dy += top

        width -= left
        height -= top

        // MakeCode: Math.min accepts two arguments

        width = Math.min(
            width,
            Math.min(W - x, W - dx)
        )

        height = Math.min(
            height,
            Math.min(H - y, H - dy)
        )

        if (width <= 0 || height <= 0) return

        let rowBuf = pins.createBuffer(width * 2)

        if (transparency == LCDTransparency.None) {

            window(dx, dy, width, height)

            for (let row = 0; row < height; row++) {

                ramRead(
                    pixelAddress(memory, x, y + row),
                    rowBuf
                )

                lcdSend(rowBuf)
            }

            return
        }

        // Transparency enabled

        for (let row = 0; row < height; row++) {

            ramRead(
                maskBase(memory) + (y + row) * 20,
                maskRow
            )

            ramRead(
                pixelAddress(memory, x, y + row),
                rowBuf
            )

            let col = 0

            while (col < width) {

                let p = x + col

                let visible =
                    (maskRow[p >> 3] &
                        (1 << (p & 7))) != 0

                if (!visible) {

                    col++
                    continue
                }

                let start = col

                while (col < width) {

                    p = x + col

                    if (
                        (maskRow[p >> 3] &
                            (1 << (p & 7))) == 0
                    ) {

                        break
                    }

                    col++
                }

                let length = col - start

                window(
                    dx + start,
                    dy + row,
                    length,
                    1
                )

                lcdSend(
                    rowBuf.slice(
                        start * 2,
                        length * 2
                    )
                )
            }
        }
    }

    //% block="set background from $memory"
    //% block.loc.pl="ustaw tło z $memory"
    //% group="Memory"
    //% weight=98
    export function setBackground(
        memory: LCDMemory
    ): void {

        if (validMemory(memory)) {

            backgroundMemory = memory
        }
    }

    //% block="restore entire background"
    //% block.loc.pl="przywróć całe tło"
    //% group="Memory"
    //% weight=97
    export function restoreBackground(): void {

        showMemory(
            backgroundMemory,
            LCDTransparency.None
        )
    }

    //% block="display changed areas of $memory transparency $transparency"
    //% block.loc.pl="wyświetl zmienione obszary $memory przezroczystość $transparency"
    //% transparency.defl=LCDTransparency.None
    //% group="Memory"
    //% weight=96
    export function showChanged(
        memory: LCDMemory,
        transparency: LCDTransparency
    ): void {

        if (!initialized) return
        if (!validMemory(memory)) return

        let i = memory - 1

        let x = dirtyX0[i]
        let y = dirtyY0[i]

        let w = dirtyX1[i] - x + 1
        let h = dirtyY1[i] - y + 1

        if (w <= 0 || h <= 0) return

        showArea(
            memory,
            x,
            y,
            w,
            h,
            x,
            y,
            transparency
        )

        clearDirty(memory)
    }


    // ========================================
    // COLORS
    // ========================================

    //% block="color $color"
    //% block.loc.pl="kolor $color"
    //% group="Colors"
    //% weight=100
    export function color(
        color: LCDColor
    ): number {

        return color
    }

    //% block="RGB red $r green $g blue $b"
    //% block.loc.pl="RGB czerwony $r zielony $g niebieski $b"
    //% r.min=0 r.max=255
    //% g.min=0 g.max=255
    //% b.min=0 b.max=255
    //% r.defl=255
    //% group="Colors"
    //% weight=99
    export function rgb(
        r: number,
        g: number,
        b: number
    ): number {

        r = Math.max(0, Math.min(255, r))
        g = Math.max(0, Math.min(255, g))
        b = Math.max(0, Math.min(255, b))

        return (r << 16) | (g << 8) | b
    }


    // ========================================
    // ADVANCED
    // ========================================

    //% block="set SPI speed $speed"
    //% block.loc.pl="ustaw szybkość SPI $speed"
    //% speed.defl=LCDSPISpeed.MHz16
    //% group="Advanced"
    //% advanced=true
    //% weight=100
    export function setSPISpeed(
        speed: LCDSPISpeed
    ): void {

        spiHz = speed

        if (initialized) {

            configureSPI()
        }
    }

    //% block="restore default settings"
    //% block.loc.pl="przywróć ustawienia domyślne"
    //% group="Advanced"
    //% advanced=true
    //% weight=99
    export function resetSettings(): void {

        spiHz = 16000000

        backgroundMemory = LCDMemory.Memory1

        if (initialized) {

            configureSPI()
        }
    }

    //% block="screen width"
    //% block.loc.pl="szerokość ekranu"
    //% group="Advanced"
    //% advanced=true
    //% weight=98
    export function screenWidth(): number {

        return W
    }

    //% block="screen height"
    //% block.loc.pl="wysokość ekranu"
    //% group="Advanced"
    //% advanced=true
    //% weight=97
    export function screenHeight(): number {

        return H
    }

    //% block="test SRAM memory"
    //% block.loc.pl="test pamięci SRAM"
    //% group="Advanced"
    //% advanced=true
    //% weight=96
    export function testMemory(): boolean {

        if (!initialized) return false

        let address = 130560

        let original = pins.createBuffer(512)
        let test = pins.createBuffer(512)
        let result = pins.createBuffer(512)

        ramRead(address, original)

        for (let i = 0; i < 512; i++) {

            test[i] = (i * 37 + 19) & 255
        }

        ramWrite(address, test)
        ramRead(address, result)

        let ok = true

        for (let i = 0; i < 512; i++) {

            if (test[i] != result[i]) {

                ok = false
            }
        }

        ramWrite(address, original)

        return ok
    }

    //% block="test display speed in ms"
    //% block.loc.pl="test szybkości wyświetlacza w ms"
    //% group="Advanced"
    //% advanced=true
    //% weight=95
    export function testSpeed(): number {

        if (!initialized) return 0

        let start = input.runningTime()

        showMemory(
            LCDMemory.Memory1,
            LCDTransparency.None
        )

        return input.runningTime() - start
    }
}