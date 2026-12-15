/**
 * ST7735S 1.8 inch 160x128
 * BBC micro:bit V2
 * SRAM 23LC1024
 * Version 0.0.5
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
//% groups='["Basic", "Pixels", "Geometry", "Text", "Memory", "Colors", "Advanced"]'
namespace LCD18 {

    let profileOn = false
    let profileSPI = 0
    let profileCalls = 0
    let profileBytes = 0
    let profileWindows = 0
    let profileStrips = 0
    let profileRGB = 0
    let profileGlyph = 0
    let profileMask = 0
    let profileOutput = 0
    let profileFast = 0
    let profileFallback = 0

    function profileTransfer(tx: Buffer, rx: Buffer): void {
        if (!profileOn) {
            pins.spiTransfer(tx, rx)
            return
        }
        let start = control.micros()
        pins.spiTransfer(tx, rx)
        profileSPI += control.micros() - start
        profileCalls++
        profileBytes += tx.length
    }

    //% blockHidden=true
    export function profileStart(): void {
        profileSPI = 0
        profileCalls = 0
        profileBytes = 0
        profileWindows = 0
        profileStrips = 0
        profileRGB = 0
        profileGlyph = 0
        profileMask = 0
        profileOutput = 0
        profileFast = 0
        profileFallback = 0
        profileOn = true
    }

    //% blockHidden=true
    export function profileTextPhase(phase: number, elapsed: number): void {
        if (!profileOn) return
        if (phase == 0) profileGlyph += elapsed
        if (phase == 1) profileMask += elapsed
        if (phase == 2) profileOutput += elapsed
        if (phase == 3) profileFast++
        if (phase == 4) profileFallback++
    }

    //% blockHidden=true
    export function profileReport(): void {
        profileOn = false
        serial.writeValue("FAST PATH", profileFast)
        serial.writeValue("FALLBACK", profileFallback)
        serial.writeValue("STRIPS", profileStrips)
        serial.writeValue("GLYPH us", profileGlyph)
        serial.writeValue("MASK us", profileMask)
        serial.writeValue("OUTPUT us", profileOutput)
        serial.writeValue("SOLID RGB us", profileRGB)
        serial.writeValue("SPI us", profileSPI)
        serial.writeValue("SPI CALLS", profileCalls)
        serial.writeValue("SPI TX BYTES", profileBytes)
        serial.writeValue("LCD WINDOWS", profileWindows)
    }


    // ========================================
    // HARDWARE
    // ========================================

    const W = 160
    const H = 128

    const FRAME = 40960
    const MASK = 2560
    const MASK_BASE = 122880

    const CHUNK = 2560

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

    // ========================================
    // REUSABLE BUFFERS
    // ========================================

    let solidColor = -1

    let fillBuf: Buffer
    let readBuf: Buffer
    let rxBuf: Buffer

    let pixelBuf: Buffer
    let pixelRx: Buffer

    let commandBuf: Buffer
    let commandRx: Buffer

    let coordinateBuf: Buffer
    let coordinateRx: Buffer

    let ramTx: Buffer
    let ramRx: Buffer

    let ramTx5: Buffer
    let ramRx5: Buffer

    let ramTx6: Buffer
    let ramRx6: Buffer

    let ramTx24: Buffer
    let ramRx24: Buffer

    let ramTx324: Buffer
    let ramRx324: Buffer

    let ramTx516: Buffer
    let ramRx516: Buffer

    let maskByte: Buffer
    let maskRow: Buffer
    let fullMask: Buffer

    let rowBuffer: Buffer

    // ========================================
    // LCD WINDOW CACHE
    // ========================================

    let cachedX0 = -1
    let cachedX1 = -1
    let cachedY0 = -1
    let cachedY1 = -1

    // ========================================
    // DIRTY AREAS
    // ========================================

    let dirtyX0: number[] = []
    let dirtyY0: number[] = []
    let dirtyX1: number[] = []
    let dirtyY1: number[] = []

    function invalidateWindow(): void {
        cachedX0 = -1
        cachedX1 = -1
        cachedY0 = -1
        cachedY1 = -1
    }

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

        commandBuf[0] = value

        profileTransfer(
            commandBuf,
            commandRx
        )

        pins.digitalWritePin(LCD_CS, 1)
    }

    function dat(value: number): void {
        allOff()

        pins.digitalWritePin(LCD_DC, 1)
        pins.digitalWritePin(LCD_CS, 0)

        commandBuf[0] = value

        profileTransfer(
            commandBuf,
            commandRx
        )

        pins.digitalWritePin(LCD_CS, 1)
    }

    function selectedCommand(value: number): void {
        pins.digitalWritePin(LCD_DC, 0)

        commandBuf[0] = value

        profileTransfer(
            commandBuf,
            commandRx
        )
    }

    function selectedCoordinates(
        first: number,
        last: number
    ): void {

        pins.digitalWritePin(LCD_DC, 1)

        coordinateBuf[0] = (first >> 8) & 255
        coordinateBuf[1] = first & 255

        coordinateBuf[2] = (last >> 8) & 255
        coordinateBuf[3] = last & 255

        profileTransfer(
            coordinateBuf,
            coordinateRx
        )
    }

    // ========================================
    // OPTIMIZED LCD WINDOW
    // ========================================

    function window(
        x: number,
        y: number,
        w: number,
        h: number
    ): void {

        configureSPI()
        allOff()
        pins.digitalWritePin(LCD_CS, 0)
        selectedWindow(x, y, w, h)
        pins.digitalWritePin(LCD_CS, 1)
    }

    function selectedWindow(x: number, y: number, w: number, h: number): void {
        if (profileOn) profileWindows++
        let x0 = x + 1
        let x1 = x + w

        let y0 = y + 2
        let y1 = y + h + 1


        if (
            x0 != cachedX0 ||
            x1 != cachedX1
        ) {

            selectedCommand(0x2A)

            selectedCoordinates(x0, x1)

            cachedX0 = x0
            cachedX1 = x1
        }

        if (
            y0 != cachedY0 ||
            y1 != cachedY1
        ) {

            selectedCommand(0x2B)

            selectedCoordinates(y0, y1)

            cachedY0 = y0
            cachedY1 = y1
        }

        selectedCommand(0x2C)

    }

    function lcdSend(data: Buffer): void {

        if (data.length <= 0) return

        configureSPI()
        allOff()

        pins.digitalWritePin(LCD_DC, 1)
        pins.digitalWritePin(LCD_CS, 0)

        if (data.length == CHUNK) {

            profileTransfer(data, rxBuf)

        } else if (data.length == 2) {

            profileTransfer(data, pixelRx)

        } else if (data.length == 1) {

            profileTransfer(data, commandRx)

        } else {

            let receive = pins.createBuffer(
                data.length
            )

            profileTransfer(data, receive)
        }

        pins.digitalWritePin(LCD_CS, 1)
    }

    // ========================================
    // OPTIMIZED SRAM COMMUNICATION
    // ========================================

    function selectRamTx(size: number): Buffer {

        if (size == CHUNK) return ramTx
        if (size == 1) return ramTx5
        if (size == 2) return ramTx6
        if (size == 20) return ramTx24
        if (size == 320) return ramTx324
        if (size == 512) return ramTx516

        return pins.createBuffer(size + 4)
    }

    function selectRamRx(size: number): Buffer {

        if (size == CHUNK) return ramRx
        if (size == 1) return ramRx5
        if (size == 2) return ramRx6
        if (size == 20) return ramRx24
        if (size == 320) return ramRx324
        if (size == 512) return ramRx516

        return pins.createBuffer(size + 4)
    }

    function setRamHeader(
        buffer: Buffer,
        op: number,
        address: number
    ): void {

        buffer[0] = op

        buffer[1] = (address >> 16) & 255
        buffer[2] = (address >> 8) & 255
        buffer[3] = address & 255
    }

    function ramTransfer(
        tx: Buffer,
        rx: Buffer
    ): void {

        configureSPI()
        allOff()

        pins.digitalWritePin(RAM_CS, 0)

        profileTransfer(tx, rx)

        pins.digitalWritePin(RAM_CS, 1)
    }

    function ramWrite(
        address: number,
        data: Buffer
    ): void {

        let size = data.length

        if (size <= 0) return

        let tx = selectRamTx(size)
        let rx = selectRamRx(size)

        setRamHeader(
            tx,
            0x02,
            address
        )

        tx.write(4, data)

        ramTransfer(tx, rx)
    }

    function ramRead(
        address: number,
        data: Buffer
    ): void {

        let size = data.length

        if (size <= 0) return

        let tx = selectRamTx(size)
        let rx = selectRamRx(size)

        setRamHeader(
            tx,
            0x03,
            address
        )

        ramTransfer(tx, rx)

        data.write(0, rx.slice(4, size))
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

        return frameBase(memory) +
            (y * W + x) * 2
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

        return (r << 16) |
            (g << 8) |
            b
    }

    function solidBuffer(
        buf: Buffer,
        color: number
    ): void {

        let hi = (color >> 8) & 255
        let lo = color & 255

        for (
            let i = 0;
            i < buf.length;
            i += 2
        ) {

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

        if (solidColor != color) {

            solidBuffer(fillBuf, color)

            solidColor = color
        }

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

        if (visible) {

            fullMask.fill(255)

        } else {

            fullMask.fill(0)
        }

        ramWrite(
            maskBase(memory),
            fullMask
        )
    }

    function setMaskPixel(
        memory: number,
        x: number,
        y: number,
        visible: boolean
    ): void {

        let index = y * W + x

        let address =
            maskBase(memory) +
            (index >> 3)

        let bit = 1 << (index & 7)

        ramRead(address, maskByte)

        let oldValue = maskByte[0]

        if (visible) {

            maskByte[0] =
                oldValue | bit

        } else {

            maskByte[0] =
                oldValue & (255 ^ bit)
        }

        if (maskByte[0] != oldValue) {

            ramWrite(address, maskByte)
        }
    }

    function getMaskPixel(
        memory: number,
        x: number,
        y: number
    ): boolean {

        let index = y * W + x

        let address =
            maskBase(memory) +
            (index >> 3)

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

        dirtyX0[i] = Math.min(
            dirtyX0[i], x
        )

        dirtyY0[i] = Math.min(
            dirtyY0[i], y
        )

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

            setMaskPixel(
                target,
                x,
                y,
                true
            )

            markDirty(
                target,
                x,
                y,
                1,
                1
            )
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

        return (pixelBuf[0] << 8) |
            pixelBuf[1]
    }

    // ========================================
    // INTERNAL BULK DRAWING API
    // ========================================

    // Stage 4: four-pixel RGB565 lookup, cached for the current colors.
    let textRGBTable: Buffer[] = []
    let textRGBForeground = -1
    let textRGBBackground = -1
    let textRGBData: Buffer[] = []
    let textRGBReceive: Buffer[] = []
    let textRGBNext = 0

    function textPrepareRGB(fg: number, bg: number): void {
        if (textRGBForeground == fg && textRGBBackground == bg) return
        for (let mask = 0; mask < 16; mask++) {
            if (textRGBTable.length <= mask) textRGBTable.push(pins.createBuffer(8))
            let entry = textRGBTable[mask]
            for (let j = 0; j < 4; j++) {
                let c = (mask & (1 << j)) ? fg : bg
                entry[2 * j] = c >> 8
                entry[2 * j + 1] = c & 255
            }
        }
        textRGBForeground = fg
        textRGBBackground = bg
    }

    function textRGBSlot(size: number): number {
        for (let i = 0; i < textRGBData.length; i++) {
            if (textRGBData[i].length == size) return i
        }
        let slot = textRGBNext
        textRGBNext = 1 - textRGBNext
        textRGBData[slot] = pins.createBuffer(size)
        textRGBReceive[slot] = pins.createBuffer(size)
        return slot
    }

    // Stage 5: exact-length reusable buffers for transparent rectangles.
    let textRunData: Buffer[] = []
    let textRunReceive: Buffer[] = []
    let textRunColors: number[] = []
    let textRunNext = 0

    function textRunSend(bytes: number, color: number): void {
        let slot = -1
        for (let i = 0; i < textRunData.length; i++) {
            if (textRunData[i].length == bytes) slot = i
        }
        if (slot < 0) {
            slot = textRunNext
            textRunNext = (textRunNext + 1) % 8
            textRunData[slot] = pins.createBuffer(bytes)
            textRunReceive[slot] = pins.createBuffer(bytes)
            textRunColors[slot] = -1
        }
        if (textRunColors[slot] != color) {
            solidBuffer(textRunData[slot], color)
            textRunColors[slot] = color
        }
        pins.digitalWritePin(LCD_DC, 1)
        profileTransfer(textRunData[slot], textRunReceive[slot])
    }

    //% blockHidden=true
    export function textRectBegin(color: number): number {
        if (!initialized) return -1
        configureSPI()
        allOff()
        pins.digitalWritePin(LCD_CS, 0)
        if (profileOn) profileStrips++
        return rgb565(color)
    }

    //% blockHidden=true
    export function textRectSelected(x: number, y: number, w: number, h: number, fg: number): void {
        if (fg < 0) return
        let right = Math.min(W, x + w)
        let bottom = Math.min(H, y + h)
        x = Math.max(0, x)
        y = Math.max(0, y)
        w = right - x
        h = bottom - y
        if (w <= 0 || h <= 0) return
        selectedWindow(x, y, w, h)
        textRunSend(w * h * 2, fg)
    }

    //% blockHidden=true
    export function textRectEnd(): void {
        pins.digitalWritePin(LCD_CS, 1)
    }

    //% blockHidden=true
    export function textWriteStrip(x: number, y: number, w: number, h: number,
        ink: Buffer, color: number, solid: boolean, background: number,
        target: LCDTarget): void {
        if (!initialized || w <= 0 || h <= 0) return
        if (x < 0 || y < 0 || x + w > W || y + h > H) return
        if (profileOn) profileStrips++
        let fg = rgb565(color)
        let bg = rgb565(background)
        if (target == LCDTarget.Screen && solid) {
            let rgbStart = control.micros()
            textPrepareRGB(fg, bg)
            let count = w * h
            let slot = textRGBSlot(count * 2)
            let data = textRGBData[slot]
            let i = 0
            while (i + 4 <= count) {
                let bits = (ink[i] ? 1 : 0) |
                    (ink[i + 1] ? 2 : 0) |
                    (ink[i + 2] ? 4 : 0) |
                    (ink[i + 3] ? 8 : 0)
                data.write(i * 2, textRGBTable[bits])
                i += 4
            }
            while (i < count) {
                let c = ink[i] ? fg : bg
                data[2 * i] = c >> 8
                data[2 * i + 1] = c & 255
                i++
            }
            if (profileOn) profileRGB += control.micros() - rgbStart
            window(x, y, w, h)
            configureSPI()
            allOff()
            pins.digitalWritePin(LCD_DC, 1)
            pins.digitalWritePin(LCD_CS, 0)
            profileTransfer(data, textRGBReceive[slot])
            pins.digitalWritePin(LCD_CS, 1)
        } else if (target == LCDTarget.Screen) {
            // Keep LCD selected throughout the strip; SRAM remains deselected.
            configureSPI()
            allOff()
            pins.digitalWritePin(LCD_CS, 0)
            for (let row = 0; row < h; row++) {
                let col = 0
                while (col < w) {
                    if (!ink[row * w + col]) { col++; continue }
                    let first = col
                    while (col < w && ink[row * w + col]) col++
                    let end = row + 1
                    while (end < h) {
                        let ok = true
                        for (let j = first; j < col; j++) {
                            if (!ink[end * w + j]) ok = false
                        }
                        if (!ok) break
                        end++
                    }
                    selectedWindow(x + first, y + row, col - first, end - row)
                    textRunSend((col - first) * (end - row) * 2, fg)
                    for (let r = row; r < end; r++) {
                        for (let j = first; j < col; j++) ink[r * w + j] = 0
                    }
                }
            }
            pins.digitalWritePin(LCD_CS, 1)
        } else if (validMemory(target)) {
            let data = pins.createBuffer(w * 2)
            let firstByte = x >> 3
            let masks = pins.createBuffer(((x + w - 1) >> 3) - firstByte + 1)
            for (let row = 0; row < h; row++) {
                let any = solid
                for (let j = 0; j < w; j++) if (ink[row * w + j]) any = true
                if (!any) continue
                let addr = pixelAddress(target, x, y + row)
                let ma = maskBase(target) + (y + row) * 20 + firstByte
                if (!solid) ramRead(addr, data)
                ramRead(ma, masks)
                for (let j = 0; j < w; j++) {
                    let on = ink[row * w + j] != 0
                    if (on || solid) {
                        let c = on ? fg : bg
                        data[j * 2] = c >> 8
                        data[j * 2 + 1] = c & 255
                        let k = ((x + j) >> 3) - firstByte
                        masks[k] = masks[k] | (1 << ((x + j) & 7))
                    }
                }
                ramWrite(addr, data)
                ramWrite(ma, masks)
                markDirty(target, x, y + row, w, 1)
            }
        }
    }

    export function fastRectangle(
        x: number,
        y: number,
        w: number,
        h: number,
        color: number,
        target: LCDTarget
    ): void {

        if (!initialized) return

        x = Math.floor(x)
        y = Math.floor(y)

        w = Math.floor(w)
        h = Math.floor(h)

        if (w <= 0 || h <= 0) return

        let right = Math.min(W, x + w)
        let bottom = Math.min(H, y + h)

        x = Math.max(0, x)
        y = Math.max(0, y)

        w = right - x
        h = bottom - y

        if (w <= 0 || h <= 0) return

        let c = rgb565(color)

        if (target == LCDTarget.Screen) {

            window(x, y, w, h)

            sendSolid(
                w * h * 2,
                c,
                false,
                0
            )

        } else if (validMemory(target)) {

            if (w == W) {

                sendSolid(
                    w * h * 2,
                    c,
                    true,
                    pixelAddress(target, 0, y)
                )

                let masks = pins.createBuffer(
                    h * 20
                )

                masks.fill(255)

                ramWrite(
                    maskBase(target) + y * 20,
                    masks
                )

            } else {

                let first = x >> 3
                let last = (right - 1) >> 3

                let masks = pins.createBuffer(
                    last - first + 1
                )

                let leftBits =
                    (255 << (x & 7)) & 255

                let rightBits =
                    255 >> (7 - ((right - 1) & 7))

                for (
                    let row = y;
                    row < bottom;
                    row++
                ) {

                    sendSolid(
                        w * 2,
                        c,
                        true,
                        pixelAddress(target, x, row)
                    )

                    let address =
                        maskBase(target) +
                        row * 20 +
                        first

                    ramRead(address, masks)

                    if (first == last) {

                        masks[0] =
                            masks[0] |
                            (leftBits & rightBits)

                    } else {

                        masks[0] =
                            masks[0] | leftBits

                        for (
                            let i = 1;
                            i < masks.length - 1;
                            i++
                        ) {

                            masks[i] = 255
                        }

                        masks[masks.length - 1] =
                            masks[masks.length - 1] |
                            rightBits
                    }

                    ramWrite(address, masks)
                }
            }

            markDirty(target, x, y, w, h)
        }
    }

    export function fastHorizontal(
        x: number,
        y: number,
        length: number,
        color: number,
        target: LCDTarget
    ): void {

        fastRectangle(
            x, y,
            length, 1,
            color, target
        )
    }

    export function fastVertical(
        x: number,
        y: number,
        length: number,
        color: number,
        target: LCDTarget
    ): void {

        fastRectangle(
            x, y,
            1, length,
            color, target
        )
    }

    // ========================================
    // INITIALIZATION
    // ========================================

    //% block="initialize display"
    //% block.loc.pl="inicjalizuj wyświetlacz"
    //% group="Basic"
    //% weight=100
    export function initialize(): void {

        initialized = false

        spiHz = 16000000

        solidColor = -1

        invalidateWindow()

        fillBuf = pins.createBuffer(CHUNK)
        readBuf = pins.createBuffer(CHUNK)
        rxBuf = pins.createBuffer(CHUNK)

        pixelBuf = pins.createBuffer(2)
        pixelRx = pins.createBuffer(2)

        commandBuf = pins.createBuffer(1)
        commandRx = pins.createBuffer(1)

        coordinateBuf = pins.createBuffer(4)
        coordinateRx = pins.createBuffer(4)

        ramTx = pins.createBuffer(CHUNK + 4)
        ramRx = pins.createBuffer(CHUNK + 4)

        ramTx5 = pins.createBuffer(5)
        ramRx5 = pins.createBuffer(5)

        ramTx6 = pins.createBuffer(6)
        ramRx6 = pins.createBuffer(6)

        ramTx24 = pins.createBuffer(24)
        ramRx24 = pins.createBuffer(24)

        ramTx324 = pins.createBuffer(324)
        ramRx324 = pins.createBuffer(324)

        ramTx516 = pins.createBuffer(516)
        ramRx516 = pins.createBuffer(516)

        maskByte = pins.createBuffer(1)
        maskRow = pins.createBuffer(20)

        fullMask = pins.createBuffer(MASK)

        rowBuffer = pins.createBuffer(W * 2)

        dirtyX0 = [W, W, W]
        dirtyY0 = [H, H, H]

        dirtyX1 = [-1, -1, -1]
        dirtyY1 = [-1, -1, -1]

        allOff()

        pins.spiPins(
            MOSI,
            MISO,
            SCK
        )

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

        pixelBuf[0] = 0x01
        pixelBuf[1] = 0x40

        profileTransfer(
            pixelBuf,
            pixelRx
        )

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

    // ========================================
    // BASIC
    // ========================================

    //% block="clear $target"
    //% block.loc.pl="wyczyść $target"
    //% target.defl=LCDTarget.Screen
    //% group="Basic"
    //% weight=99
    export function clear(
        target: LCDTarget
    ): void {

        if (!initialized) return

        if (target == LCDTarget.Screen) {

            window(0, 0, W, H)

            sendSolid(
                FRAME,
                0,
                false,
                0
            )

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

            sendSolid(
                FRAME,
                c,
                false,
                0
            )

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

        if (
            action ==
            LCDPixelAction.Transparent
        ) {

            if (validMemory(target)) {

                setMaskPixel(
                    target,
                    x,
                    y,
                    false
                )

                markDirty(
                    target,
                    x,
                    y,
                    1,
                    1
                )
            }

            return
        }

        if (
            action ==
            LCDPixelAction.Restore
        ) {

            let c = readPixel565(
                x,
                y,
                backgroundMemory
            )

            let visible = true

            if (validMemory(target)) {

                visible = getMaskPixel(
                    backgroundMemory,
                    x,
                    y
                )
            }

            writePixel565(
                x,
                y,
                c,
                target
            )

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

        if (
            x1 == x2 &&
            y1 == y2
        ) {

            writePixel565(
                x2,
                y2,
                rgb565(color),
                0
            )

            return
        }

        if (
            previous ==
            LCDPreviousObject.Restore
        ) {

            restorePixel(x1, y1)

        } else if (
            previous ==
            LCDPreviousObject.Off
        ) {

            writePixel565(
                x1,
                y1,
                0,
                0
            )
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

        writePixel565(
            x,
            y,
            c,
            0
        )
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

        return !getMaskPixel(
            memory,
            x,
            y
        )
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

        if (
            transparency ==
            LCDTransparency.None
        ) {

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
                0, 0,
                W, H,
                0, 0,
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

        width = Math.min(
            width,
            Math.min(W - x, W - dx)
        )

        height = Math.min(
            height,
            Math.min(H - y, H - dy)
        )

        if (width <= 0 || height <= 0) return

        // ====================================
        // WITHOUT TRANSPARENCY
        // ====================================

        if (
            transparency ==
            LCDTransparency.None
        ) {

            window(
                dx,
                dy,
                width,
                height
            )

            // Full-width contiguous memory

            if (width == W && x == 0) {

                let bytes = height * W * 2

                let address = pixelAddress(
                    memory,
                    0,
                    y
                )

                while (bytes > 0) {

                    let n = Math.min(
                        bytes,
                        CHUNK
                    )

                    let data: Buffer

                    if (n == CHUNK) {

                        data = readBuf

                    } else {

                        data = pins.createBuffer(n)
                    }

                    ramRead(address, data)

                    lcdSend(data)

                    address += n
                    bytes -= n
                }

                return
            }

            let rowBuf = pins.createBuffer(
                width * 2
            )

            for (
                let row = 0;
                row < height;
                row++
            ) {

                ramRead(
                    pixelAddress(
                        memory,
                        x,
                        y + row
                    ),
                    rowBuf
                )

                lcdSend(rowBuf)
            }

            return
        }

        // ====================================
        // WITH TRANSPARENCY
        // ====================================

        // Read mask only once.

        let masks = pins.createBuffer(
            height * 20
        )

        ramRead(
            maskBase(memory) + y * 20,
            masks
        )

        // Skip invisible rows.
        // Transfer only visible pixel runs.

        for (
            let row = 0;
            row < height;
            row++
        ) {

            let rowVisible = false

            for (
                let col = 0;
                col < width;
                col++
            ) {

                let p = x + col

                if (
                    masks[
                    row * 20 + (p >> 3)
                    ] &
                    (1 << (p & 7))
                ) {

                    rowVisible = true
                    break
                }
            }

            if (!rowVisible) continue

            ramRead(
                pixelAddress(
                    memory,
                    0,
                    y + row
                ),
                rowBuffer
            )

            let col = 0

            while (col < width) {

                let p = x + col

                let visible =
                    (
                        masks[
                        row * 20 + (p >> 3)
                        ] &
                        (1 << (p & 7))
                    ) != 0

                if (!visible) {

                    col++
                    continue
                }

                let start = col

                while (col < width) {

                    p = x + col

                    if (
                        (
                            masks[
                            row * 20 + (p >> 3)
                            ] &
                            (1 << (p & 7))
                        ) == 0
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
                    rowBuffer.slice(
                        (x + start) * 2,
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
            x, y,
            w, h,
            x, y,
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

        r = Math.max(
            0,
            Math.min(255, r)
        )

        g = Math.max(
            0,
            Math.min(255, g)
        )

        b = Math.max(
            0,
            Math.min(255, b)
        )

        return (r << 16) |
            (g << 8) |
            b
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

        invalidateWindow()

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

        backgroundMemory =
            LCDMemory.Memory1

        invalidateWindow()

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
