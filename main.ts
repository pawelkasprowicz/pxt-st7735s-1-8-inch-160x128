serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

basic.pause(2000)

serial.writeLine("==============================")
serial.writeLine("ST7735S 1.8 160x128")
serial.writeLine("LIBRARY TEST v0.0.1")
serial.writeLine("==============================")

led.enable(false)

let start = input.runningTime()

LCD18.initialize()

serial.writeLine("INIT OK")
serial.writeLine("INIT TIME: " + (input.runningTime() - start) + " ms")
serial.writeLine("DEFAULT SPI: 16 MHz")
serial.writeLine("WIDTH: " + LCD18.screenWidth())
serial.writeLine("HEIGHT: " + LCD18.screenHeight())

// ========================================
// TEST 1 - SRAM
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 1: SRAM")

if (LCD18.testMemory()) {
    serial.writeLine("SRAM TEST: OK")
} else {
    serial.writeLine("SRAM TEST: ERROR")
}

// ========================================
// TEST 2 - LCD COLORS
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 2: LCD COLORS")

let colors = [
    LCDColor.Red,
    LCDColor.Green,
    LCDColor.Blue,
    LCDColor.White,
    LCDColor.Black
]

let names = [
    "RED",
    "GREEN",
    "BLUE",
    "WHITE",
    "BLACK"
]

for (let i = 0; i < colors.length; i++) {

    start = input.runningTime()

    LCD18.fill(LCDTarget.Screen, colors[i])

    serial.writeLine(
        names[i] + ": " +
        (input.runningTime() - start) + " ms"
    )

    basic.pause(1000)
}

// ========================================
// TEST 3 - THREE MEMORIES
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 3: THREE MEMORIES")

start = input.runningTime()

LCD18.fill(LCDTarget.Memory1, LCDColor.Red)

serial.writeLine(
    "MEMORY 1 WRITE: " +
    (input.runningTime() - start) + " ms"
)

start = input.runningTime()

LCD18.fill(LCDTarget.Memory2, LCDColor.Green)

serial.writeLine(
    "MEMORY 2 WRITE: " +
    (input.runningTime() - start) + " ms"
)

start = input.runningTime()

LCD18.fill(LCDTarget.Memory3, LCDColor.Blue)

serial.writeLine(
    "MEMORY 3 WRITE: " +
    (input.runningTime() - start) + " ms"
)

let memories = [
    LCDMemory.Memory1,
    LCDMemory.Memory2,
    LCDMemory.Memory3
]

for (let i = 0; i < memories.length; i++) {

    start = input.runningTime()

    LCD18.showMemory(
        memories[i],
        LCDTransparency.None
    )

    serial.writeLine(
        "MEMORY " + (i + 1) +
        " DISPLAY: " +
        (input.runningTime() - start) + " ms"
    )

    basic.pause(1500)
}

// ========================================
// TEST 4 - READ PIXELS
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 4: READ PIXELS")

for (let i = 0; i < memories.length; i++) {

    let c = LCD18.readPixel(
        80,
        64,
        memories[i]
    )

    serial.writeLine(
        "MEMORY " + (i + 1) +
        " COLOR: " + c
    )

    if (c == colors[i]) {
        serial.writeLine("COLOR: OK")
    } else {
        serial.writeLine("COLOR: ERROR")
    }
}

// ========================================
// TEST 5 - TRANSPARENCY
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 5: TRANSPARENCY")

LCD18.clear(LCDTarget.Memory2)

if (LCD18.isTransparent(10, 10, LCDMemory.Memory2)) {

    serial.writeLine("CLEAR MASK: OK")

} else {

    serial.writeLine("CLEAR MASK: ERROR")
}

LCD18.pixel(
    10,
    10,
    LCDColor.Black,
    LCDPixelAction.Show,
    LCDTarget.Memory2
)

if (!LCD18.isTransparent(10, 10, LCDMemory.Memory2)) {

    serial.writeLine("OPAQUE BLACK: OK")

} else {

    serial.writeLine("OPAQUE BLACK: ERROR")
}

LCD18.pixel(
    10,
    10,
    LCDColor.Black,
    LCDPixelAction.Transparent,
    LCDTarget.Memory2
)

if (LCD18.isTransparent(10, 10, LCDMemory.Memory2)) {

    serial.writeLine("TRANSPARENT PIXEL: OK")

} else {

    serial.writeLine("TRANSPARENT PIXEL: ERROR")
}

// ========================================
// TEST 6 - TRANSPARENT IMAGE
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 6: TRANSPARENT IMAGE")

LCD18.fill(LCDTarget.Screen, LCDColor.Blue)

LCD18.clear(LCDTarget.Memory2)

for (let y = 0; y < 20; y++) {

    for (let x = 0; x < 20; x++) {

        if ((x + y) % 2 == 0) {

            LCD18.pixel(
                x,
                y,
                LCDColor.Yellow,
                LCDPixelAction.Show,
                LCDTarget.Memory2
            )

        } else {

            LCD18.pixel(
                x,
                y,
                LCDColor.Black,
                LCDPixelAction.Show,
                LCDTarget.Memory2
            )
        }
    }
}

start = input.runningTime()

LCD18.showMemory(
    LCDMemory.Memory2,
    LCDTransparency.Enabled
)

serial.writeLine(
    "TRANSPARENT FRAME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(2000)

// ========================================
// TEST 7 - DISPLAY AREA
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 7: DISPLAY AREA")

start = input.runningTime()

LCD18.showArea(
    LCDMemory.Memory2,
    0,
    0,
    20,
    20,
    70,
    54,
    LCDTransparency.Enabled
)

serial.writeLine(
    "AREA 20x20: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(2000)

// ========================================
// TEST 8 - BACKGROUND RESTORE
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 8: BACKGROUND RESTORE")

LCD18.fill(
    LCDTarget.Memory1,
    LCDColor.Blue
)

LCD18.setBackground(
    LCDMemory.Memory1
)

LCD18.restoreBackground()

LCD18.pixel(
    10,
    64,
    LCDColor.White,
    LCDPixelAction.Show,
    LCDTarget.Screen
)

start = input.runningTime()

for (let x = 10; x < 150; x++) {

    LCD18.movePixel(
        x,
        64,
        x + 1,
        64,
        LCDColor.White,
        LCDPreviousObject.Restore
    )

    basic.pause(10)
}

serial.writeLine(
    "ANIMATION TIME: " +
    (input.runningTime() - start) + " ms"
)

basic.pause(1000)

// ========================================
// TEST 9 - CHANGED AREA
// ========================================

serial.writeLine("------------------------------")
serial.writeLine("TEST 9: CHANGED AREA")

LCD18.showMemory(
    LCDMemory.Memory1,
    LCDTransparency.None
)

for (let y = 50; y < 60; y++) {

    for (let x = 70; x < 80; x++) {

        LCD18.pixel(
            x,
            y,
            LCDColor.Red,
            LCDPixelAction.Show,
            LCDTarget.Memory1
        )
    }
}

start = input.runningTime()

LCD18.showChanged(
    LCDMemory.Memory1,
    LCDTransparency.None
)

serial.writeLine(
    "CHANGED AREA 10x10: " +
    (input.runningTime() - start) + " ms"
)

// ========================================
// TEST COMPLETE
// ========================================

serial.writeLine("==============================")
serial.writeLine("TEST COMPLETE")
serial.writeLine("==============================")