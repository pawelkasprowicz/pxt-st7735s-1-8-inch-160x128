enum LCDShapeFill {
    //% block="outline"
    //% block.loc.pl="kontur"
    Outline = 0,

    //% block="filled"
    //% block.loc.pl="wypełnienie"
    Filled = 1
}

enum LCDShapeAnchor {
    //% block="top left"
    //% block.loc.pl="lewy górny narożnik"
    TopLeft = 0,

    //% block="center"
    //% block.loc.pl="środek"
    Center = 1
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
    //% block="ellipse"
    //% block.loc.pl="elipsa"
    Ellipse = 0,

    //% block="circle"
    //% block.loc.pl="okrąg"
    Circle = 1
}

namespace LCD18 {

    // ========================================
    // GEOMETRY ENGINE v0.0.3
    // ========================================

    function geoPixel(
        x: number,
        y: number,
        color: number,
        target: LCDTarget
    ): void {

        if (
            x < 0 ||
            y < 0 ||
            x >= screenWidth() ||
            y >= screenHeight()
        ) return

        pixel(
            x,
            y,
            color,
            LCDPixelAction.Show,
            target
        )
    }

    // ========================================
    // HORIZONTAL LINE
    // ========================================

    function geoSpan(
        x1: number,
        x2: number,
        y: number,
        color: number,
        target: LCDTarget
    ): void {

        if (y < 0 || y >= screenHeight()) return

        let left = x1
        let right = x2

        left = Math.max(0, left)
        right = Math.min(screenWidth() - 1, right)

        if (left > right) return

        fastHorizontal(left, y, right - left + 1, color, target)
    }

    // ========================================
    // THICK PIXEL
