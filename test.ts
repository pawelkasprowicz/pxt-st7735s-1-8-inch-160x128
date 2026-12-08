// tu są testy; nie będzie to kompilowane, gdy ten pakiet będzie używany jako rozszerzenie.
led.enable(false)

serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

serial.writeLine("==========================")
serial.writeLine("ST7735S LCD 160x128")
serial.writeLine("LIBRARY TEST v0.0.5")
serial.writeLine("==========================")

LCD18.initialize()

serial.writeLine("INIT OK")

// SRAM TEST

if (LCD18.testMemory()) {
    serial.writeLine("SRAM TEST: OK")
} else {
    serial.writeLine("SRAM TEST: ERROR")
}

// SCREEN COLORS

let colors = [
    0xFF0000,
    0x00FF00,
    0x0000FF,
    0xFFFFFF,
    0x000000
]

for (let c of colors) {
    LCD18.fill(LCDTarget.Screen, c)
    basic.pause(500)
}

// GEOMETRY

LCD18.clear(LCDTarget.Screen)

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    5, 5, 65, 50,
    LCDShapeFill.Filled,
    0xFF0000,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    1, 0
)

LCD18.ellipse(
    LCDEllipseType.Circle,
    120, 30, 25, 25,
    LCDShapeFill.Filled,
    0x00FF00,
    LCDShapeAnchor.Center,
    LCDTarget.Screen,
    1
)

LCD18.triangle(
    5, 120,
    40, 65,
    75, 120,
    LCDShapeFill.Filled,
    0x0000FF,
    LCDTarget.Screen,
    1
)

LCD18.rectangle(
    LCDRectangleType.Rectangle,
    85, 65, 65, 50,
    LCDShapeFill.Outline,
    0xFFFF00,
    LCDShapeAnchor.TopLeft,
    LCDTarget.Screen,
    3, 8
)

basic.pause(2000)

// THREE SRAM MEMORIES

LCD18.fill(LCDTarget.Memory1, 0xFF0000)
LCD18.fill(LCDTarget.Memory2, 0x00FF00)
LCD18.fill(LCDTarget.Memory3, 0x0000FF)

LCD18.showMemory(
    LCDMemory.Memory1,
    LCDTransparency.None
)

basic.pause(1000)

LCD18.showMemory(
    LCDMemory.Memory2,
    LCDTransparency.None
)

basic.pause(1000)

LCD18.showMemory(
    LCDMemory.Memory3,
    LCDTransparency.None
)

basic.pause(1000)

// MEMORY COLOR TEST

if (
    LCD18.readPixel(80, 64, LCDMemory.Memory1) == 0xFF0000 &&
    LCD18.readPixel(80, 64, LCDMemory.Memory2) == 0x00FF00 &&
    LCD18.readPixel(80, 64, LCDMemory.Memory3) == 0x0000FF
) {
    serial.writeLine("MEMORY COLORS: OK")
} else {
    serial.writeLine("MEMORY COLORS: ERROR")
}

// TRANSPARENCY TEST

LCD18.clear(LCDTarget.Memory1)

LCD18.ellipse(
    LCDEllipseType.Circle,
    80, 64, 40, 40,
    LCDShapeFill.Filled,
    0xFF0000,
    LCDShapeAnchor.Center,
    LCDTarget.Memory1,
    1
)

if (
    LCD18.isTransparent(0, 0, LCDMemory.Memory1) &&
    !LCD18.isTransparent(80, 64, LCDMemory.Memory1)
) {
    serial.writeLine("TRANSPARENCY MASK: OK")
} else {
    serial.writeLine("TRANSPARENCY MASK: ERROR")
}

LCD18.fill(LCDTarget.Screen, 0xFFFFFF)

LCD18.showMemory(
    LCDMemory.Memory1,
    LCDTransparency.Enabled
)

basic.pause(2000)

// SPEED TEST

let speeds = [
    LCDSPISpeed.MHz16,
    LCDSPISpeed.MHz32
]

for (let speed of speeds) {

    LCD18.setSPISpeed(speed)

    serial.writeLine(
        "SPI: " + speed / 1000000 + " MHz"
    )

    let start = input.runningTimeMicros()

    for (let i = 0; i < 100; i++) {
        LCD18.fill(LCDTarget.Screen, 0x00FFFF)
    }

    let elapsed = input.runningTimeMicros() - start

    serial.writeLine(
        "AVERAGE FULL SCREEN: " +
        elapsed / 100000 + " ms"
    )

    serial.writeLine(
        "SRAM DISPLAY: " +
        LCD18.testSpeed() + " ms"
    )

    if (LCD18.testMemory()) {
        serial.writeLine("SRAM TEST: OK")
    } else {
        serial.writeLine("SRAM TEST: ERROR")
    }
}

// RESTORE DEFAULT SETTINGS

LCD18.resetSettings()

LCD18.clear(LCDTarget.Screen)

serial.writeLine("==========================")
serial.writeLine("TEST COMPLETE")
serial.writeLine("==========================")
