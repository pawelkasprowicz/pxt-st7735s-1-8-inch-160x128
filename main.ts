serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

basic.pause(2000)

serial.writeLine("==============================")
serial.writeLine("ST7735S 1.8 160x128")
serial.writeLine("GEOMETRY TEST v0.0.2")
serial.writeLine("==============================")

led.enable(false)

LCD18.initialize()

serial.writeLine("INIT OK")

let start = 0

// ========================================
// TEST 1 - LINES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 1: LINES")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.line(
    0, 0, 159, 127,
    LCDColor.Red,
    LCDTarget.Screen,
    1
)

LCD18.line(
    159, 0, 0, 127,
    LCDColor.Green,
    LCDTarget.Screen,
    1
)

LCD18.line(
    0, 64, 159, 64,
    LCDColor.White,
    LCDTarget.Screen,
    3
)

LCD18.line(
    80, 0, 80, 127,
    LCDColor.Yellow,
    LCDTarget.Screen,
    5
)

serial.writeLine(
    "LINES TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 2 - RECTANGLES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 2: RECTANGLES")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    5, 5,
    65, 45,
    LCDShapeFill.Outline,
    LCDColor.White,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    1,
    0
)

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    85, 5,
    65, 45,
    LCDShapeFill.Filled,
    LCDColor.Red,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    1,
    0
)

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    5, 65,
    65, 45,
    LCDShapeFill.Outline,
    LCDColor.Green,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    4,
    10
)

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    85, 65,
    65, 45,
    LCDShapeFill.Filled,
    LCDColor.Blue,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    1,
    12
)

serial.writeLine(
    "RECTANGLES TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 3 - SQUARES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 3: SQUARES")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.rectangle(
    LCDRectangleType.Square,
    40, 64,
    50, 20,
    LCDShapeFill.Outline,
    LCDColor.Yellow,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    3,
    0
)

LCD18.rectangle(
    LCDRectangleType.Square,
    120, 64,
    50, 10,
    LCDShapeFill.Filled,
    LCDColor.Cyan,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1,
    8
)

serial.writeLine(
    "SQUARES TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 4 - CIRCLES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 4: CIRCLES")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.ellipse(
    LCDEllipseType.Circle,
    40, 32,
    25, 10,
    LCDShapeFill.Outline,
    LCDColor.White,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

LCD18.ellipse(
    LCDEllipseType.Circle,
    120, 32,
    25, 10,
    LCDShapeFill.Filled,
    LCDColor.Red,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

LCD18.ellipse(
    LCDEllipseType.Circle,
    40, 95,
    25, 10,
    LCDShapeFill.Outline,
    LCDColor.Green,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    5
)

LCD18.ellipse(
    LCDEllipseType.Circle,
    120, 95,
    25, 10,
    LCDShapeFill.Filled,
    LCDColor.Blue,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

serial.writeLine(
    "CIRCLES TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 5 - ELLIPSES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 5: ELLIPSES")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.ellipse(
    LCDEllipseType.Ellipse,
    40, 32,
    35, 20,
    LCDShapeFill.Outline,
    LCDColor.Yellow,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

LCD18.ellipse(
    LCDEllipseType.Ellipse,
    120, 32,
    35, 20,
    LCDShapeFill.Filled,
    LCDColor.Magenta,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

LCD18.ellipse(
    LCDEllipseType.Ellipse,
    40, 95,
    20, 28,
    LCDShapeFill.Outline,
    LCDColor.Green,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    4
)

LCD18.ellipse(
    LCDEllipseType.Ellipse,
    120, 95,
    20, 28,
    LCDShapeFill.Filled,
    LCDColor.Cyan,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

serial.writeLine(
    "ELLIPSES TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 6 - TRIANGLES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 6: TRIANGLES")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.triangle(
    40, 5,
    5, 55,
    75, 55,
    LCDShapeFill.Outline,
    LCDColor.White,
    LCDTarget.Screen,
    1
)

LCD18.triangle(
    120, 5,
    85, 55,
    155, 55,
    LCDShapeFill.Filled,
    LCDColor.Red,
    LCDTarget.Screen,
    1
)

LCD18.triangle(
    40, 65,
    5, 120,
    75, 120,
    LCDShapeFill.Outline,
    LCDColor.Green,
    LCDTarget.Screen,
    4
)

LCD18.triangle(
    85, 65,
    155, 65,
    120, 120,
    LCDShapeFill.Filled,
    LCDColor.Yellow,
    LCDTarget.Screen,
    1
)

serial.writeLine(
    "TRIANGLES TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 7 - SCREEN CLIPPING
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 7: CLIPPING")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    -20, -20,
    60, 60,
    LCDShapeFill.Filled,
    LCDColor.Red,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    1,
    0
)

LCD18.ellipse(
    LCDEllipseType.Circle,
    159, 127,
    40, 40,
    LCDShapeFill.Filled,
    LCDColor.Green,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

LCD18.line(
    -30, 64,
    190, 64,
    LCDColor.White,
    LCDTarget.Screen,
    3
)

serial.writeLine(
    "CLIPPING TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(3000)

// ========================================
// TEST 8 - GEOMETRY IN SRAM
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 8: GEOMETRY IN SRAM")

LCD18.clear(LCDTarget.Memory1)
LCD18.clear(LCDTarget.Memory2)
LCD18.clear(LCDTarget.Memory3)

LCD18.fill(
    LCDTarget.Screen,
    LCDColor.Blue
)

start = input.runningTime()

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    10, 10,
    40, 40,
    LCDShapeFill.Filled,
    LCDColor.Red,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Memory1,
    1,
    5
)

serial.writeLine(
    "MEMORY 1 RECTANGLE: " +
    (input.runningTime() - start) + " ms"
)

start = input.runningTime()

LCD18.ellipse(
    LCDEllipseType.Circle,
    80, 64,
    20, 20,
    LCDShapeFill.Filled,
    LCDColor.Green,
    LCDShapeAnchor.Center,
    LCDTarget.Memory2,
    1
)

serial.writeLine(
    "MEMORY 2 CIRCLE: " +
    (input.runningTime() - start) + " ms"
)

start = input.runningTime()

LCD18.triangle(
    130, 75,
    105, 120,
    155, 120,
    LCDShapeFill.Filled,
    LCDColor.Yellow,
    LCDTarget.Memory3,
    1
)

serial.writeLine(
    "MEMORY 3 TRIANGLE: " +
    (input.runningTime() - start) + " ms"
)

LCD18.showMemory(
    LCDMemory.Memory1,
    LCDTransparency.Enabled
)

LCD18.showMemory(
    LCDMemory.Memory2,
    LCDTransparency.Enabled
)

LCD18.showMemory(
    LCDMemory.Memory3,
    LCDTransparency.Enabled
)

basic.pause(3000)

// ========================================
// TEST 9 - COLORS AND MASKS
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 9: COLORS AND MASKS")

if (
    LCD18.readPixel(30, 30, LCDMemory.Memory1)
    == LCDColor.Red
) {
    serial.writeLine("RECTANGLE COLOR: OK")
} else {
    serial.writeLine("RECTANGLE COLOR: ERROR")
}

if (
    LCD18.readPixel(80, 64, LCDMemory.Memory2)
    == LCDColor.Green
) {
    serial.writeLine("CIRCLE COLOR: OK")
} else {
    serial.writeLine("CIRCLE COLOR: ERROR")
}

if (
    LCD18.readPixel(130, 100, LCDMemory.Memory3)
    == LCDColor.Yellow
) {
    serial.writeLine("TRIANGLE COLOR: OK")
} else {
    serial.writeLine("TRIANGLE COLOR: ERROR")
}

let memories = [
    LCDMemory.Memory1,
    LCDMemory.Memory2,
    LCDMemory.Memory3
]

for (let i = 0; i < 3; i++) {

    if (
        LCD18.isTransparent(
            0, 0,
            memories[i]
        )
    ) {
        serial.writeLine(
            "MEMORY " + (i + 1) +
            " BACKGROUND MASK: OK"
        )
    } else {
        serial.writeLine(
            "MEMORY " + (i + 1) +
            " BACKGROUND MASK: ERROR"
        )
    }
}

if (
    !LCD18.isTransparent(
        30, 30,
        LCDMemory.Memory1
    )
) {
    serial.writeLine("RECTANGLE MASK: OK")
} else {
    serial.writeLine("RECTANGLE MASK: ERROR")
}

if (
    !LCD18.isTransparent(
        80, 64,
        LCDMemory.Memory2
    )
) {
    serial.writeLine("CIRCLE MASK: OK")
} else {
    serial.writeLine("CIRCLE MASK: ERROR")
}

if (
    !LCD18.isTransparent(
        130, 100,
        LCDMemory.Memory3
    )
) {
    serial.writeLine("TRIANGLE MASK: OK")
} else {
    serial.writeLine("TRIANGLE MASK: ERROR")
}

// ========================================
// TEST 10 - SPEED BENCHMARK
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 10: SPEED BENCHMARK")

LCD18.clear(LCDTarget.Screen)

start = input.runningTime()

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    0, 0,
    160, 128,
    LCDShapeFill.Filled,
    LCDColor.Red,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    1,
    0
)

serial.writeLine(
    "FULL SCREEN RECTANGLE: " +
    (input.runningTime() - start) + " ms"
)

start = input.runningTime()

LCD18.fill(
    LCDTarget.Screen,
    LCDColor.Green
)

serial.writeLine(
    "FULL SCREEN FILL: " +
    (input.runningTime() - start) + " ms"
)

serial.writeLine("==============================")
serial.writeLine("GEOMETRY TEST COMPLETE")
serial.writeLine("==============================")