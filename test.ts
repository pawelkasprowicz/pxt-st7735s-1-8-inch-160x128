serial.redirectToUSB()

LCD18.initialize()

let page = 0
let pageCount = 8

function check(name: string, result: boolean): void {
    if (result) {
        serial.writeLine("PASS | " + name)
    } else {
        serial.writeLine("FAIL | " + name)
    }
}

function title(value: string): void {
    LCD18.clear(LCDTarget.Screen)

    LCD18.showText(
        value,
        2, 2,
        LCDFont.Small,
        0xFFFF00,
        LCDTarget.Screen
    )

    LCD18.fastHorizontal(
        0, 13, 160,
        0x808080,
        LCDTarget.Screen
    )
}

function showPage(): void {

    serial.writeLine("")
    serial.writeLine("========================")
    serial.writeValue("PAGE", page + 1)
    serial.writeLine("========================")

    // ============================
    // 1. ALL FONTS
    // ============================

    if (page == 0) {

        title("1. ALL FONTS")

        LCD18.showText(
            "Small 123456789",
            2, 19,
            LCDFont.Small,
            0xFFFFFF,
            LCDTarget.Screen
        )

        LCD18.showText(
            "Standard 123",
            2, 33,
            LCDFont.Standard,
            0x00FF00,
            LCDTarget.Screen
        )

        LCD18.showText(
            "Large 123",
            2, 50,
            LCDFont.Large,
            0x00FFFF,
            LCDTarget.Screen
        )

        LCD18.showText(
            "0123456789",
            2, 73,
            LCDFont.Digital,
            0xFF8000,
            LCDTarget.Screen
        )

        LCD18.showText(
            "Proportional 123",
            2, 99,
            LCDFont.Proportional,
            0xFF00FF,
            LCDTarget.Screen
        )

        check("Small height",
            LCD18.textHeight(LCDFont.Small) == 9)

        check("Standard height",
            LCD18.textHeight(LCDFont.Standard) == 12)

        check("Large height",
            LCD18.textHeight(LCDFont.Large) == 16)

        check("Digital height",
            LCD18.textHeight(LCDFont.Digital) == 14)

        check("Proportional height",
            LCD18.textHeight(LCDFont.Proportional) == 9)
    }

    // ============================
    // 2. POLISH CHARACTERS
    // ============================

    else if (page == 1) {

        title("2. POLISH CHARACTERS")

        let lower = "~a~c~e~l~n~o~s~x~z"
        let upper = "~A~C~E~L~N~O~S~X~Z"

        LCD18.showText(
            lower, 2, 19,
            LCDFont.Small,
            0xFFFFFF,
            LCDTarget.Screen
        )

        LCD18.showText(
            upper, 2, 32,
            LCDFont.Standard,
            0x00FF00,
            LCDTarget.Screen
        )

        LCD18.showText(
            lower, 2, 49,
            LCDFont.Large,
            0x00FFFF,
            LCDTarget.Screen
        )

        LCD18.showText(
            upper, 2, 70,
            LCDFont.Digital,
            0xFF8000,
            LCDTarget.Screen
        )

        LCD18.showText(
            "Za~z~o~l~c g~e~sl~a ja~x~n",
            2, 94,
            LCDFont.Proportional,
            0xFF00FF,
            LCDTarget.Screen
        )

        LCD18.showText(
            "Tilde: ~~",
            2, 111,
            LCDFont.Small,
            0xFFFFFF,
            LCDTarget.Screen
        )

        check("Polish width",
            LCD18.textWidth(lower, LCDFont.Small) == 53)

        check("Tilde width",
            LCD18.textWidth("~~", LCDFont.Small) ==
            LCD18.textWidth("A", LCDFont.Small))
    }

    // ============================
    // 3. TEXT STYLES
    // ============================

    else if (page == 2) {

        title("3. TEXT STYLES")

        LCD18.showText(
            "Normal",
            5, 20,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Normal
        )

        LCD18.showText(
            "Bold",
            5, 40,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Bold
        )

        LCD18.showText(
            "Italic",
            5, 60,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Italic
        )

        LCD18.showText(
            "Bold italic",
            5, 80,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen,
            1,
            LCDTextStyle.BoldItalic
        )

        LCD18.showText(
            "Underline",
            5, 101,
            LCDFont.Standard,
            0x00FFFF,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Normal,
            LCDTextBackground.Transparent,
            0,
            LCDShapeAnchor.TopLeft,
            LCDTextRotation.Deg0,
            1,
            LCDTextUnderline.Yes
        )

        check("Bold width",
            LCD18.textWidth(
                "ABC", LCDFont.Small,
                1, 1, LCDTextStyle.Bold
            ) >
            LCD18.textWidth(
                "ABC", LCDFont.Small
            )
        )
    }

    // ============================
    // 4. SCALE AND SPACING
    // ============================

    else if (page == 3) {

        title("4. SCALE AND SPACING")

        LCD18.showText(
            "Scale 1",
            2, 18,
            LCDFont.Small,
            0xFFFFFF,
            LCDTarget.Screen,
            1
        )

        LCD18.showText(
            "Scale 2",
            2, 32,
            LCDFont.Small,
            0x00FF00,
            LCDTarget.Screen,
            2
        )

        LCD18.showText(
            "Scale 3",
            2, 55,
            LCDFont.Small,
            0x00FFFF,
            LCDTarget.Screen,
            3
        )

        LCD18.showText(
            "ABCDE",
            2, 91,
            LCDFont.Small,
            0xFF8000,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Normal,
            LCDTextBackground.Transparent,
            0,
            LCDShapeAnchor.TopLeft,
            LCDTextRotation.Deg0,
            0
        )

        LCD18.showText(
            "ABCDE",
            2, 108,
            LCDFont.Small,
            0xFF8000,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Normal,
            LCDTextBackground.Transparent,
            0,
            LCDShapeAnchor.TopLeft,
            LCDTextRotation.Deg0,
            5
        )

        check("Scale 2 height",
            LCD18.textHeight(LCDFont.Small, 2) == 18)

        check("Scale 3 height",
            LCD18.textHeight(LCDFont.Small, 3) == 27)

        check("Spacing",
            LCD18.textWidth("ABC", LCDFont.Small, 1, 5) ==
            LCD18.textWidth("ABC", LCDFont.Small, 1, 0) + 10)
    }

    // ============================
    // 5. ROTATION
    // ============================

    else if (page == 4) {

        title("5. ROTATION")

        let angles = [
            LCDTextRotation.Deg0,
            LCDTextRotation.Deg45,
            LCDTextRotation.Deg90,
            LCDTextRotation.Deg135,
            LCDTextRotation.Deg180,
            LCDTextRotation.Deg225,
            LCDTextRotation.Deg270,
            LCDTextRotation.Deg315
        ]

        let positionsX = [
            20, 60, 100, 140,
            20, 60, 100, 140
        ]

        let positionsY = [
            42, 42, 42, 42,
            94, 94, 94, 94
        ]

        for (let i = 0; i < 8; i++) {

            LCD18.pixel(
                positionsX[i],
                positionsY[i],
                0xFF0000,
                LCDPixelAction.Show,
                LCDTarget.Screen
            )

            LCD18.showText(
                "" + angles[i],
                positionsX[i],
                positionsY[i],
                LCDFont.Small,
                0xFFFFFF,
                LCDTarget.Screen,
                1,
                LCDTextStyle.Normal,
                LCDTextBackground.Transparent,
                0,
                LCDShapeAnchor.Center,
                angles[i]
            )
        }
    }

    // ============================
    // 6. BACKGROUND
    // ============================

    else if (page == 5) {

        title("6. BACKGROUND")

        for (let x = 0; x < 160; x += 16) {

            let color = 0x004040

            if ((x / 16) % 2 == 0) {
                color = 0x400040
            }

            LCD18.fastRectangle(
                x, 18, 16, 110,
                color,
                LCDTarget.Screen
            )
        }

        LCD18.showText(
            "Transparent",
            5, 25,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen
        )

        LCD18.showText(
            "Solid",
            5, 55,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Normal,
            LCDTextBackground.Solid,
            0x0000FF
        )

        LCD18.showText(
            "1234567890",
            5, 90,
            LCDFont.Digital,
            0xFFFF00,
            LCDTarget.Screen,
            1,
            LCDTextStyle.Normal,
            LCDTextBackground.Solid,
            0x000000
        )
    }

    // ============================
    // 7. NUMBERS AND CHARACTERS
    // ============================

    else if (page == 6) {

        title("7. NUMBERS AND CHARACTERS")

        LCD18.showNumber(
            12345,
            5, 20,
            LCDFont.Standard,
            0xFFFFFF,
            LCDTarget.Screen
        )

        LCD18.showNumber(
            -123.456,
            5, 40,
            LCDFont.Standard,
            0x00FF00,
            LCDTarget.Screen,
            2
        )

        LCD18.showNumber(
            3.14159,
            5, 60,
            LCDFont.Large,
            0x00FFFF,
            LCDTarget.Screen,
            3
        )

        LCD18.showNumber(
            0.05,
            5, 83,
            LCDFont.Digital,
            0xFF8000,
            LCDTarget.Screen,
            2
        )

        LCD18.showCharacter(
            "~z",
            5, 106,
            LCDFont.Large,
            0xFF00FF,
            LCDTarget.Screen
        )

        LCD18.showCharacter(
            "A",
            35, 106,
            LCDFont.Large,
            0xFFFFFF,
            LCDTarget.Screen
        )
    }

    // ============================
    // 8. SRAM AND TRANSPARENCY
    // ============================

    else if (page == 7) {

        title("8. SRAM TEXT")

        LCD18.clear(LCDTarget.Memory1)
        LCD18.clear(LCDTarget.Memory2)
        LCD18.clear(LCDTarget.Memory3)

        LCD18.showText(
            "MEMORY 1",
            5, 25,
            LCDFont.Standard,
            0xFF0000,
            LCDTarget.Memory1
        )

        LCD18.showText(
            "MEMORY 2",
            5, 55,
            LCDFont.Standard,
            0x00FF00,
            LCDTarget.Memory2
        )

        LCD18.showText(
            "MEMORY 3",
            5, 85,
            LCDFont.Standard,
            0x00FFFF,
            LCDTarget.Memory3
        )

        check("Memory 1 transparent",
            LCD18.isTransparent(
                0, 0, LCDMemory.Memory1
            )
        )

        check("Memory 2 transparent",
            LCD18.isTransparent(
                0, 0, LCDMemory.Memory2
            )
        )

        check("Memory 3 transparent",
            LCD18.isTransparent(
                0, 0, LCDMemory.Memory3
            )
        )

        LCD18.fastRectangle(
            0, 15, 160, 113,
            0x202040,
            LCDTarget.Screen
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
    }

    serial.writeLine("VISUAL CHECK REQUIRED")
    serial.writeLine("PAGE FINISHED")
}

// ============================
// BUTTONS
// ============================

input.onButtonPressed(Button.A, function () {

    page += 1

    if (page >= pageCount) {
        page = 0
    }

    showPage()
})

input.onButtonPressed(Button.B, function () {

    page -= 1

    if (page < 0) {
        page = pageCount - 1
    }

    showPage()
})

input.onButtonPressed(Button.AB, function () {
    showPage()
})

serial.writeLine("========================")
serial.writeLine("LCD18 FUNCTIONAL TEST")
serial.writeLine("VERSION 0.0.7")
serial.writeLine("========================")

check("Font data", LCD18.fontDataValid())

showPage()