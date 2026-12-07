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

enum LCDRectangleType {
    //% block="rectangle"
    //% block.loc.pl="prostokąt"
    Rectangle = 0,

    //% block="square"
    //% block.loc.pl="kwadrat"
    Square = 1
}

enum LCDEllipseType {
    //% block="circle"
    //% block.loc.pl="okrąg"
    Circle = 0,

    //% block="ellipse"
    //% block.loc.pl="elipsa"
    Ellipse = 1
}

enum LCDFill {
    //% block="outline"
    //% block.loc.pl="kontur"
    Outline = 0,

    //% block="filled"
    //% block.loc.pl="wypełniony"
    Filled = 1
}

enum LCDAnchor {
    //% block="top left"
    //% block.loc.pl="lewy górny róg"
    TopLeft = 0,

    //% block="center"
    //% block.loc.pl="środek"
    Center = 1
}

enum LCDTextStyle {
    //% block="normal"
    //% block.loc.pl="normalny"
    Normal = 0,

    //% block="bold"
    //% block.loc.pl="pogrubiony"
    Bold = 1,

    //% block="italic"
    //% block.loc.pl="kursywa"
    Italic = 2,

    //% block="bold italic"
    //% block.loc.pl="pogrubiona kursywa"
    BoldItalic = 3
}

enum LCDFont {
    //% block="standard 5x7"
    //% block.loc.pl="standardowa 5x7"
    Standard = 0,

    //% block="readable 8x12"
    //% block.loc.pl="czytelna 8x12"
    Readable = 1,

    //% block="large 12x16"
    //% block.loc.pl="duża 12x16"
    Large = 2,

    //% block="digital"
    //% block.loc.pl="cyfrowa"
    Digital = 3,

    //% block="proportional"
    //% block.loc.pl="proporcjonalna"
    Proportional = 4
}

enum LCDBackground {
    //% block="transparent"
    //% block.loc.pl="przezroczyste"
    Transparent = 0,

    //% block="solid"
    //% block.loc.pl="wypełnione"
    Solid = 1
}

enum LCDRotation {
    //% block="0°"
    R0 = 0,

    //% block="45°"
    R45 = 45,

    //% block="90°"
    R90 = 90,

    //% block="135°"
    R135 = 135,

    //% block="180°"
    R180 = 180,

    //% block="225°"
    R225 = 225,

    //% block="270°"
    R270 = 270,

    //% block="315°"
    R315 = 315
}

enum LCDOrientation {
    //% block="0°"
    R0 = 0,

    //% block="90°"
    R90 = 90,

    //% block="180°"
    R180 = 180,

    //% block="270°"
    R270 = 270
}

enum LCDSPISpeed {
    //% block="1 MHz"
    MHz1 = 1,

    //% block="2 MHz"
    MHz2 = 2,

    //% block="4 MHz"
    MHz4 = 4,

    //% block="8 MHz"
    MHz8 = 8,

    //% block="16 MHz"
    MHz16 = 16,

    //% block="32 MHz"
    MHz32 = 32
}


//% color=#1676B8 icon="\uf108"
//% block="LCD 1.8 ST7735S"
//% groups='["Basic", "Pixels", "Shapes", "Text", "Images", "Memory", "Advanced"]'
namespace LCD18 {

    // ========================================
    // BASIC
    // ========================================

    //% block="initialize display"
    //% block.loc.pl="inicjalizuj wyświetlacz"
    //% group="Basic"
    //% weight=100
    export function initialize(): void {
    }

    //% block="clear $target"
    //% block.loc.pl="wyczyść $target"
    //% target.defl=LCDTarget.Screen
    //% group="Basic"
    //% weight=99
    export function clear(target: LCDTarget): void {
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
    }

    //% block="set brightness $brightness \\%"
    //% block.loc.pl="ustaw jasność $brightness \\%"
    //% brightness.min=0 brightness.max=100
    //% brightness.defl=100
    //% group="Basic"
    //% weight=97
    export function brightness(
        brightness: number
    ): void {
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
    }

    //% block="move pixel from X $x1 Y $y1 to X $x2 Y $y2 color $color previous pixel $previous"
    //% block.loc.pl="przesuń piksel z X $x1 Y $y1 do X $x2 Y $y2 kolor $color poprzedni piksel $previous"
    //% x1.defl=10 y1.defl=10
    //% x2.defl=11 y2.defl=10
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% previous.defl=LCDPreviousObject.Restore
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
    }

    //% block="restore background pixel X $x Y $y"
    //% block.loc.pl="przywróć tło piksela X $x Y $y"
    //% group="Pixels"
    //% weight=98
    export function restorePixel(
        x: number,
        y: number
    ): void {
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
        return 0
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
        return false
    }


    // ========================================
    // SHAPES
    // ========================================

    //% block="line X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 color $color to $target || thickness $thickness"
    //% block.loc.pl="linia X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 kolor $color zapisz do $target || grubość $thickness"
    //% x1.defl=10 y1.defl=10
    //% x2.defl=100 y2.defl=50
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=20
    //% target.defl=LCDTarget.Screen
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Shapes"
    //% weight=100
    export function line(
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        color: number,
        target: LCDTarget,
        thickness: number = 1
    ): void {
    }

    //% block="$shape X $x Y $y width $width height $height color $color $fill anchor $anchor to $target || corner radius $radius thickness $thickness"
    //% block.loc.pl="$shape X $x Y $y szerokość $width wysokość $height kolor $color $fill punkt odniesienia $anchor zapisz do $target || promień narożnika $radius grubość konturu $thickness"
    //% shape.defl=LCDRectangleType.Rectangle
    //% x.defl=10 y.defl=10
    //% width.defl=40 height.defl=20
    //% width.min=1 height.min=1
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% fill.defl=LCDFill.Outline
    //% anchor.defl=LCDAnchor.TopLeft
    //% target.defl=LCDTarget.Screen
    //% radius.defl=0 radius.min=0
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=20
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Shapes"
    //% weight=99
    export function rectangle(
        shape: LCDRectangleType,
        x: number,
        y: number,
        width: number,
        height: number,
        color: number,
        fill: LCDFill,
        anchor: LCDAnchor,
        target: LCDTarget,
        radius: number = 0,
        thickness: number = 1
    ): void {
    }

    //% block="$shape X $x Y $y radius X $rx radius Y $ry color $color $fill anchor $anchor to $target || thickness $thickness"
    //% block.loc.pl="$shape X $x Y $y promień X $rx promień Y $ry kolor $color $fill punkt odniesienia $anchor zapisz do $target || grubość konturu $thickness"
    //% shape.defl=LCDEllipseType.Circle
    //% x.defl=80 y.defl=64
    //% rx.defl=20 ry.defl=20
    //% rx.min=1 ry.min=1
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% fill.defl=LCDFill.Outline
    //% anchor.defl=LCDAnchor.Center
    //% target.defl=LCDTarget.Screen
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=20
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Shapes"
    //% weight=98
    export function ellipse(
        shape: LCDEllipseType,
        x: number,
        y: number,
        rx: number,
        ry: number,
        color: number,
        fill: LCDFill,
        anchor: LCDAnchor,
        target: LCDTarget,
        thickness: number = 1
    ): void {
    }

    //% block="triangle X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 X3 $x3 Y3 $y3 color $color $fill to $target || thickness $thickness"
    //% block.loc.pl="trójkąt X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 X3 $x3 Y3 $y3 kolor $color $fill zapisz do $target || grubość konturu $thickness"
    //% x1.defl=20 y1.defl=60
    //% x2.defl=60 y2.defl=10
    //% x3.defl=100 y3.defl=60
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% fill.defl=LCDFill.Outline
    //% target.defl=LCDTarget.Screen
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=20
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Shapes"
    //% weight=97
    export function triangle(
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        x3: number,
        y3: number,
        color: number,
        fill: LCDFill,
        target: LCDTarget,
        thickness: number = 1
    ): void {
    }


    // ========================================
    // TEXT
    // ========================================

    //% block="write $text X $x Y $y color $color size $size to $target || style $style anchor $anchor font $font rotation $rotation background $background background color $bgColor underline $underline spacing $spacing"
    //% block.loc.pl="napisz $text X $x Y $y kolor $color wielkość $size zapisz do $target || styl $style punkt odniesienia $anchor czcionka $font obrót $rotation tło $background kolor tła $bgColor podkreślenie $underline odstęp $spacing"
    //% text.defl="Witaj!"
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% bgColor.shadow="colorNumberPicker"
    //% bgColor.defl=0x000000
    //% size.defl=2
    //% size.min=1 size.max=10
    //% spacing.defl=1
    //% target.defl=LCDTarget.Screen
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Text"
    //% weight=100
    export function text(
        text: string,
        x: number,
        y: number,
        color: number,
        size: number,
        target: LCDTarget,
        style: LCDTextStyle = LCDTextStyle.Normal,
        anchor: LCDAnchor = LCDAnchor.TopLeft,
        font: LCDFont = LCDFont.Standard,
        rotation: LCDRotation = LCDRotation.R0,
        background: LCDBackground = LCDBackground.Transparent,
        bgColor: number = 0,
        underline: boolean = false,
        spacing: number = 1
    ): void {
    }

    //% block="write number $value X $x Y $y color $color size $size to $target || decimal places $decimals anchor $anchor"
    //% block.loc.pl="napisz liczbę $value X $x Y $y kolor $color wielkość $size zapisz do $target || miejsca po przecinku $decimals punkt odniesienia $anchor"
    //% decimals.defl=0
    //% decimals.min=0 decimals.max=6
    //% size.defl=2
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% target.defl=LCDTarget.Screen
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Text"
    //% weight=99
    export function number(
        value: number,
        x: number,
        y: number,
        color: number,
        size: number,
        target: LCDTarget,
        decimals: number = 0,
        anchor: LCDAnchor = LCDAnchor.TopLeft
    ): void {
    }

    //% block="text width $text size $size font $font"
    //% block.loc.pl="szerokość tekstu $text wielkość $size czcionka $font"
    //% size.defl=2
    //% group="Text"
    //% weight=98
    export function textWidth(
        text: string,
        size: number,
        font: LCDFont
    ): number {
        return 0
    }

    //% block="text height $text size $size font $font"
    //% block.loc.pl="wysokość tekstu $text wielkość $size czcionka $font"
    //% size.defl=2
    //% group="Text"
    //% weight=97
    export function textHeight(
        text: string,
        size: number,
        font: LCDFont
    ): number {
        return 0
    }


    // ========================================
    // IMAGES
    // ========================================

    //% block="draw image $imageID X $x Y $y to $target || scale $scale rotation $rotation anchor $anchor"
    //% block.loc.pl="narysuj obraz nr $imageID X $x Y $y zapisz do $target || skala $scale obrót $rotation punkt odniesienia $anchor"
    //% imageID.defl=1
    //% scale.defl=1
    //% target.defl=LCDTarget.Screen
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Images"
    //% weight=100
    export function drawImage(
        imageID: number,
        x: number,
        y: number,
        target: LCDTarget,
        scale: number = 1,
        rotation: LCDRotation = LCDRotation.R0,
        anchor: LCDAnchor = LCDAnchor.TopLeft
    ): void {
    }

    //% block="move image $imageID from X $x1 Y $y1 to X $x2 Y $y2 previous image $previous"
    //% block.loc.pl="przesuń obraz nr $imageID z X $x1 Y $y1 do X $x2 Y $y2 poprzedni obraz $previous"
    //% imageID.defl=1
    //% previous.defl=LCDPreviousObject.Restore
    //% inlineInputMode=external
    //% group="Images"
    //% weight=99
    export function moveImage(
        imageID: number,
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        previous: LCDPreviousObject
    ): void {
    }


    // ========================================
    // MEMORY
    // ========================================

    //% block="display $memory transparency $transparency"
    //% block.loc.pl="wyświetl $memory przezroczystość $transparency"
    //% memory.defl=LCDMemory.Memory1
    //% transparency.defl=LCDTransparency.None
    //% group="Memory"
    //% weight=100
    export function showMemory(
        memory: LCDMemory,
        transparency: LCDTransparency
    ): void {
    }

    //% block="display area from $memory source X $x Y $y width $width height $height position X $dx Y $dy transparency $transparency"
    //% block.loc.pl="wyświetl fragment $memory źródło X $x Y $y szerokość $width wysokość $height pozycja X $dx Y $dy przezroczystość $transparency"
    //% memory.defl=LCDMemory.Memory1
    //% x.defl=0 y.defl=0
    //% width.defl=20 height.defl=20
    //% width.min=1 height.min=1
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
    }

    //% block="set background from $memory"
    //% block.loc.pl="ustaw tło z $memory"
    //% group="Memory"
    //% weight=98
    export function setBackground(
        memory: LCDMemory
    ): void {
    }

    //% block="restore entire background"
    //% block.loc.pl="przywróć całe tło"
    //% group="Memory"
    //% weight=97
    export function restoreBackground(): void {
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
    }

    //% block="set screen orientation $orientation"
    //% block.loc.pl="ustaw orientację ekranu $orientation"
    //% group="Advanced"
    //% advanced=true
    //% weight=99
    export function setOrientation(
        orientation: LCDOrientation
    ): void {
    }

    //% block="restore default settings"
    //% block.loc.pl="przywróć ustawienia domyślne"
    //% group="Advanced"
    //% advanced=true
    //% weight=98
    export function resetSettings(): void {
    }

    //% block="test SRAM memory"
    //% block.loc.pl="test pamięci SRAM"
    //% group="Advanced"
    //% advanced=true
    //% weight=97
    export function testMemory(): boolean {
        return false
    }

    //% block="test display speed in ms"
    //% block.loc.pl="test szybkości wyświetlacza w ms"
    //% group="Advanced"
    //% advanced=true
    //% weight=96
    export function testSpeed(): number {
        return 0
    }

    //% block="screen width"
    //% block.loc.pl="szerokość ekranu"
    //% group="Advanced"
    //% advanced=true
    //% weight=95
    export function screenWidth(): number {
        return 160
    }

    //% block="screen height"
    //% block.loc.pl="wysokość ekranu"
    //% group="Advanced"
    //% advanced=true
    //% weight=94
    export function screenHeight(): number {
        return 128
    }
}