enum LCDShapeFill {
    //% block="outline"
    //% block.loc.pl="kontur"
    Outline = 0,

    //% block="filled"
    //% block.loc.pl="wypeĹ‚nienie"
    Filled = 1
}

enum LCDShapeAnchor {
    //% block="top left"
    //% block.loc.pl="lewy gĂłrny naroĹĽnik"
    TopLeft = 0,

    //% block="center"
    //% block.loc.pl="Ĺ›rodek"
    Center = 1
}

enum LCDRectangleType {
    //% block="rectangle"
    //% block.loc.pl="prostokÄ…t"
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
    //% block.loc.pl="okrÄ…g"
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
    // ========================================

    function geoBrush(
        x: number,
        y: number,
        thickness: number,
        color: number,
        target: LCDTarget
    ): void {

        let a = Math.floor((thickness - 1) / 2)
        let b = Math.floor(thickness / 2)

        for (let yy = y - a; yy <= y + b; yy++) {

            geoSpan(
                x - a,
                x + b,
                yy,
                color,
                target
            )
        }
    }

    // ========================================
    // LINE - BRESENHAM
    // ========================================

    //% block="line X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 color $color to $target || thickness $thickness"
    //% block.loc.pl="linia X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 kolor $color w $target || gruboĹ›Ä‡ $thickness"
    //% blockId=lcd18_geometry_line
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% x1.defl=10 y1.defl=10
    //% x2.defl=100 y2.defl=100
    //% target.defl=LCDTarget.Screen
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=32
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Geometry"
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

        x1 = Math.floor(x1)
        y1 = Math.floor(y1)
        x2 = Math.floor(x2)
        y2 = Math.floor(y2)

        thickness = Math.max(
            1,
            Math.min(32, Math.floor(thickness))
        )

        let a = Math.floor((thickness - 1) / 2)
        let b = Math.floor(thickness / 2)
        if (x1 == x2 || y1 == y2) {
            fastRectangle(Math.min(x1, x2) - a, Math.min(y1, y2) - a,
                Math.abs(x2 - x1) + thickness, Math.abs(y2 - y1) + thickness, color, target)
            return
        }
        // Accumulate the union of Bresenham square brushes per visible row.
        let left: number[] = []
        let right: number[] = []
        for (let y = 0; y < screenHeight(); y++) {
            left.push(screenWidth())
            right.push(-1)
        }
        let dx = Math.abs(x2 - x1)
        let dy = -Math.abs(y2 - y1)
        let sx = x1 < x2 ? 1 : -1
        let sy = y1 < y2 ? 1 : -1
        let error = dx + dy
        while (true) {
            let lo = Math.max(0, y1 - a)
            let hi = Math.min(screenHeight() - 1, y1 + b)
            for (let y = lo; y <= hi; y++) {
                left[y] = Math.min(left[y], x1 - a)
                right[y] = Math.max(right[y], x1 + b)
            }
            if (x1 == x2 && y1 == y2) break
            let e2 = 2 * error
            if (e2 >= dy) { error += dy; x1 += sx }
            if (e2 <= dx) { error += dx; y1 += sy }
        }
        for (let y = 0; y < screenHeight(); y++) {
            if (left[y] <= right[y]) geoSpan(left[y], right[y], y, color, target)
        }
    }

    // ========================================
    // ROUNDED RECTANGLE HELPERS
    // ========================================

    function geoRoundedInset(
        row: number,
        height: number,
        radius: number
    ): number {

        if (radius <= 0) return 0

        let distance = 0

        if (row < radius) {

            distance = radius - row - 1

        } else if (row >= height - radius) {

            distance = row - (height - radius)
        }

        if (distance <= 0) return 0

        let value =
            radius * radius -
            distance * distance

        value = Math.max(0, value)

        return radius -
            Math.floor(Math.sqrt(value))
    }

    // ========================================
    // RECTANGLE / SQUARE
    // ========================================

    //% block="$shape X $x Y $y width $width height $height $style color $color anchor $anchor to $target || thickness $thickness corner radius $radius"
    //% block.loc.pl="$shape X $x Y $y szerokoĹ›Ä‡ $width wysokoĹ›Ä‡ $height $style kolor $color punkt odniesienia $anchor w $target || gruboĹ›Ä‡ $thickness promieĹ„ naroĹĽnikĂłw $radius"
    //% blockId=lcd18_geometry_rectangle
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% x.defl=10 y.defl=10
    //% width.defl=40 height.defl=30
    //% style.defl=LCDShapeFill.Outline
    //% anchor.defl=LCDShapeAnchor.TopLeft
    //% target.defl=LCDTarget.Screen
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=32
    //% radius.defl=0
    //% radius.min=0 radius.max=80
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Geometry"
    //% weight=99
    export function rectangle(
        shape: LCDRectangleType,
        x: number,
        y: number,
        width: number,
        height: number,
        style: LCDShapeFill,
        color: number,
        anchor: LCDShapeAnchor,
        target: LCDTarget,
        thickness: number = 1,
        radius: number = 0
    ): void {

        x = Math.floor(x)
        y = Math.floor(y)

        width = Math.floor(width)
        height = Math.floor(height)

        if (shape == LCDRectangleType.Square) {

            height = width
        }

        if (width <= 0 || height <= 0) return

        thickness = Math.max(
            1,
            Math.min(32, Math.floor(thickness))
        )

        radius = Math.max(0, Math.floor(radius))

        radius = Math.min(
            radius,
            Math.floor(Math.min(width, height) / 2)
        )

        if (anchor == LCDShapeAnchor.Center) {

            x -= Math.floor(width / 2)
            y -= Math.floor(height / 2)
        }

        if (radius == 0) {
            if (style == LCDShapeFill.Filled || width <= 2 * thickness || height <= 2 * thickness) {
                fastRectangle(x, y, width, height, color, target)
            } else {
                fastRectangle(x, y, width, thickness, color, target)
                fastRectangle(x, y + height - thickness, width, thickness, color, target)
                fastRectangle(x, y + thickness, thickness, height - 2 * thickness, color, target)
                fastRectangle(x + width - thickness, y + thickness, thickness, height - 2 * thickness, color, target)
            }
            return
        }

        let innerWidth = width - 2 * thickness
        let innerHeight = height - 2 * thickness

        let innerRadius = Math.max(
            0,
            radius - thickness
        )

        let firstRow = Math.max(0, -y)

        let lastRow = Math.min(
            height - 1,
            screenHeight() - 1 - y
        )

        for (
            let row = firstRow;
            row <= lastRow;
            row++
        ) {

            let inset = geoRoundedInset(
                row,
                height,
                radius
            )

            let left = x + inset
            let right = x + width - 1 - inset

            let yy = y + row

            if (
                style == LCDShapeFill.Filled ||
                innerWidth <= 0 ||
                innerHeight <= 0 ||
                row < thickness ||
                row >= height - thickness
            ) {

                geoSpan(
                    left,
                    right,
                    yy,
                    color,
                    target
                )

            } else {

                let innerInset = geoRoundedInset(
                    row - thickness,
                    innerHeight,
                    innerRadius
                )

                let innerLeft =
                    x + thickness + innerInset

                let innerRight =
                    x + width - 1 -
                    thickness - innerInset

                if (innerLeft > innerRight) {

                    geoSpan(
                        left,
                        right,
                        yy,
                        color,
                        target
                    )

                } else {

                    if (left < innerLeft) {

                        geoSpan(
                            left,
                            innerLeft - 1,
                            yy,
                            color,
                            target
                        )
                    }

                    if (innerRight < right) {

                        geoSpan(
                            innerRight + 1,
                            right,
                            yy,
                            color,
                            target
                        )
                    }
                }
            }
        }
    }

    // ========================================
    // ELLIPSE HELPERS
    // ========================================

    function geoEllipseExtent(
        dy: number,
        rx: number,
        ry: number
    ): number {

        if (ry <= 0) return rx

        let value =
            1 - (dy * dy) / (ry * ry)

        value = Math.max(0, value)

        return Math.floor(
            rx * Math.sqrt(value)
        )
    }

    // ========================================
    // ELLIPSE / CIRCLE
    // ========================================

    //% block="$shape X $x Y $y radius X $rx radius Y $ry $style color $color anchor $anchor to $target || thickness $thickness"
    //% block.loc.pl="$shape X $x Y $y promieĹ„ X $rx promieĹ„ Y $ry $style kolor $color punkt odniesienia $anchor w $target || gruboĹ›Ä‡ $thickness"
    //% blockId=lcd18_geometry_ellipse
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% x.defl=80 y.defl=64
    //% rx.defl=30 ry.defl=20
    //% style.defl=LCDShapeFill.Outline
    //% anchor.defl=LCDShapeAnchor.Center
    //% target.defl=LCDTarget.Screen
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=32
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Geometry"
    //% weight=98
    export function ellipse(
        shape: LCDEllipseType,
        x: number,
        y: number,
        rx: number,
        ry: number,
        style: LCDShapeFill,
        color: number,
        anchor: LCDShapeAnchor,
        target: LCDTarget,
        thickness: number = 1
    ): void {

        x = Math.floor(x)
        y = Math.floor(y)

        rx = Math.floor(rx)
        ry = Math.floor(ry)

        if (shape == LCDEllipseType.Circle) {

            ry = rx
        }

        if (rx < 0 || ry < 0) return

        thickness = Math.max(
            1,
            Math.min(32, Math.floor(thickness))
        )

        if (anchor == LCDShapeAnchor.TopLeft) {

            x += rx
            y += ry
        }

        if (rx == 0 || ry == 0) {

            line(
                x - rx,
                y - ry,
                x + rx,
                y + ry,
                color,
                target,
                thickness
            )

            return
        }

        let innerRX = rx - thickness
        let innerRY = ry - thickness

        let firstRow = Math.max(-ry, -y)

        let lastRow = Math.min(
            ry,
            screenHeight() - 1 - y
        )

        for (
            let dy = firstRow;
            dy <= lastRow;
            dy++
        ) {

            let outer = geoEllipseExtent(
                dy,
                rx,
                ry
            )

            let yy = y + dy

            if (
                style == LCDShapeFill.Filled ||
                innerRX <= 0 ||
                innerRY <= 0 ||
                Math.abs(dy) > innerRY
            ) {

                geoSpan(
                    x - outer,
                    x + outer,
                    yy,
                    color,
                    target
                )

            } else {

                let inner = geoEllipseExtent(
                    dy,
                    innerRX,
                    innerRY
                )

                if (outer > inner) {

                    geoSpan(
                        x - outer,
                        x - inner - 1,
                        yy,
                        color,
                        target
                    )

                    geoSpan(
                        x + inner + 1,
                        x + outer,
                        yy,
                        color,
                        target
                    )

                } else {

                    geoPixel(
                        x - outer,
                        yy,
                        color,
                        target
                    )

                    geoPixel(
                        x + outer,
                        yy,
                        color,
                        target
                    )
                }
            }
        }
    }

    // ========================================
    // TRIANGLE HELPERS
    // ========================================

    function geoTriangleEdge(
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        y: number,
        intersections: number[]
    ): void {

        if (y1 == y2) {

            if (y == y1) {

                intersections.push(x1)
                intersections.push(x2)
            }

            return
        }

        if (
            y < Math.min(y1, y2) ||
            y > Math.max(y1, y2)
        ) return

        let x = x1 +
            (y - y1) *
            (x2 - x1) /
            (y2 - y1)

        intersections.push(x)
    }

    // ========================================
    // TRIANGLE
    // ========================================

    //% block="triangle X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 X3 $x3 Y3 $y3 $style color $color to $target || thickness $thickness"
    //% block.loc.pl="trĂłjkÄ…t X1 $x1 Y1 $y1 X2 $x2 Y2 $y2 X3 $x3 Y3 $y3 $style kolor $color w $target || gruboĹ›Ä‡ $thickness"
    //% blockId=lcd18_geometry_triangle
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% x1.defl=80 y1.defl=10
    //% x2.defl=20 y2.defl=100
    //% x3.defl=140 y3.defl=100
    //% style.defl=LCDShapeFill.Outline
    //% target.defl=LCDTarget.Screen
    //% thickness.defl=1
    //% thickness.min=1 thickness.max=32
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Geometry"
    //% weight=97
    export function triangle(
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        x3: number,
        y3: number,
        style: LCDShapeFill,
        color: number,
        target: LCDTarget,
        thickness: number = 1
    ): void {

        x1 = Math.floor(x1)
        y1 = Math.floor(y1)

        x2 = Math.floor(x2)
        y2 = Math.floor(y2)

        x3 = Math.floor(x3)
        y3 = Math.floor(y3)

        if (style == LCDShapeFill.Outline) {

            line(
                x1, y1,
                x2, y2,
                color,
                target,
                thickness
            )

            line(
                x2, y2,
                x3, y3,
                color,
                target,
                thickness
            )

            line(
                x3, y3,
                x1, y1,
                color,
                target,
                thickness
            )

            return
        }

        let minY = Math.min(
            y1,
            Math.min(y2, y3)
        )

        let maxY = Math.max(
            y1,
            Math.max(y2, y3)
        )

        minY = Math.max(0, minY)

        maxY = Math.min(
            screenHeight() - 1,
            maxY
        )

        for (let y = minY; y <= maxY; y++) {

            let intersections: number[] = []

            geoTriangleEdge(
                x1, y1,
                x2, y2,
                y,
                intersections
            )

            geoTriangleEdge(
                x2, y2,
                x3, y3,
                y,
                intersections
            )

            geoTriangleEdge(
                x3, y3,
                x1, y1,
                y,
                intersections
            )

            if (intersections.length > 0) {

                let left = intersections[0]
                let right = intersections[0]

                for (
                    let i = 1;
                    i < intersections.length;
                    i++
                ) {

                    left = Math.min(
                        left,
                        intersections[i]
                    )

                    right = Math.max(
                        right,
                        intersections[i]
                    )
                }

                geoSpan(
                    Math.ceil(left),
                    Math.floor(right),
                    y,
                    color,
                    target
                )
            }
        }
    }
}
