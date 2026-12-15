enum LCDFont {
    //% block="small 5x9"
    //% block.loc.pl="mała 5x9"
    Small = 0,

    //% block="standard 8x12"
    //% block.loc.pl="standardowa 8x12"
    Standard = 1,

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

namespace LCD18 {

    // ========================================
    // FONT ENGINE v0.0.7
    // BITMAP FONT 5x9
    // ========================================

    const fontCharacters =
        " ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789" +
        ".,:;!?+-*/=<>%()[]{}" +
        "_\"'\\|#@$&^~"

    const polishCharacters = "ACELNOSXZacelnosxz"

    const polishStart = fontCharacters.length
    const specialStart = polishStart + 18

    const specialCodes: number[] = [
        176, 177, 215, 247, 169,
        181, 172, 163, 18
    ]

    const FONT_WIDTH = 5
    const FONT_HEIGHT = 9

    // Each character contains 9 rows.
    // Each row contains 5 active bits.
    // Row 0: upper accent
    // Rows 1-7: main character
    // Row 8: lower accent

    const fontBitmap = hex`
        00 00 00 00 00 00 00 00 00

        00 0E 11 11 1F 11 11 11 00
        00 1E 11 11 1E 11 11 1E 00
        00 0E 11 10 10 10 11 0E 00
        00 1E 11 11 11 11 11 1E 00
        00 1F 10 10 1E 10 10 1F 00
        00 1F 10 10 1E 10 10 10 00
        00 0E 11 10 17 11 11 0F 00
        00 11 11 11 1F 11 11 11 00
        00 0E 04 04 04 04 04 0E 00
        00 07 02 02 02 12 12 0C 00
        00 11 12 14 18 14 12 11 00
        00 10 10 10 10 10 10 1F 00
        00 11 1B 15 15 11 11 11 00
        00 11 19 15 13 11 11 11 00
        00 0E 11 11 11 11 11 0E 00
        00 1E 11 11 1E 10 10 10 00
        00 0E 11 11 11 15 12 0D 00
        00 1E 11 11 1E 14 12 11 00
        00 0F 10 10 0E 01 01 1E 00
        00 1F 04 04 04 04 04 04 00
        00 11 11 11 11 11 11 0E 00
        00 11 11 11 11 11 0A 04 00
        00 11 11 11 15 15 15 0A 00
        00 11 11 0A 04 0A 11 11 00
        00 11 11 0A 04 04 04 04 00
        00 1F 01 02 04 08 10 1F 00

        00 00 00 0E 01 0F 11 0F 00
        00 10 10 16 19 11 11 1E 00
        00 00 00 0E 10 10 11 0E 00
        00 01 01 0D 13 11 11 0F 00
        00 00 00 0E 11 1F 10 0E 00
        00 06 09 08 1C 08 08 08 00
        00 00 00 0F 11 11 0F 01 0E
        00 10 10 16 19 11 11 11 00
        00 04 00 0C 04 04 04 0E 00
        00 02 00 06 02 02 02 12 0C
        00 10 10 12 14 18 14 12 00
        00 0C 04 04 04 04 04 0E 00
        00 00 00 1A 15 15 15 15 00
        00 00 00 16 19 11 11 11 00
        00 00 00 0E 11 11 11 0E 00
        00 00 00 1E 11 11 1E 10 10
        00 00 00 0F 11 11 0F 01 01
        00 00 00 16 19 10 10 10 00
        00 00 00 0F 10 0E 01 1E 00
        00 08 08 1C 08 08 09 06 00
        00 00 00 11 11 11 13 0D 00
        00 00 00 11 11 11 0A 04 00
        00 00 00 11 11 15 15 0A 00
        00 00 00 11 0A 04 0A 11 00
        00 00 00 11 11 11 0F 01 0E
        00 00 00 1F 02 04 08 1F 00

        00 0E 11 13 15 19 11 0E 00
        00 04 0C 04 04 04 04 0E 00
        00 0E 11 01 02 04 08 1F 00
        00 1E 01 01 0E 01 01 1E 00
        00 02 06 0A 12 1F 02 02 00
        00 1F 10 10 1E 01 01 1E 00
        00 0E 10 10 1E 11 11 0E 00
        00 1F 01 02 04 08 08 08 00
        00 0E 11 11 0E 11 11 0E 00
        00 0E 11 11 0F 01 01 0E 00

        00 00 00 00 00 00 0C 0C 00
        00 00 00 00 00 00 0C 04 08
        00 00 0C 0C 00 0C 0C 00 00
        00 00 0C 0C 00 0C 04 08 00
        00 04 04 04 04 04 00 04 00
        00 0E 11 01 02 04 00 04 00

        00 00 04 04 1F 04 04 00 00
        00 00 00 00 1F 00 00 00 00
        00 00 15 0E 1F 0E 15 00 00
        00 01 02 02 04 08 08 10 00
        00 00 00 1F 00 1F 00 00 00
        00 02 04 08 10 08 04 02 00
        00 08 04 02 01 02 04 08 00
        00 11 02 04 08 10 11 00 00

        00 02 04 08 08 08 04 02 00
        00 08 04 02 02 02 04 08 00
        00 0E 08 08 08 08 08 0E 00
        00 0E 02 02 02 02 02 0E 00
        00 06 08 08 10 08 08 06 00
        00 0C 02 02 01 02 02 0C 00

        00 00 00 00 00 00 00 1F 00
        00 0A 0A 0A 00 00 00 00 00
        00 04 04 08 00 00 00 00 00
        00 10 08 08 04 02 02 01 00
        00 04 04 04 04 04 04 04 00
        00 0A 0A 1F 0A 1F 0A 0A 00
        00 0E 11 17 15 17 10 0E 00
        00 04 0F 14 0E 05 1E 04 00
        00 0C 12 14 08 15 12 0D 00
        00 04 0A 11 00 00 00 00 00
        00 00 00 09 16 00 00 00 00

        00 0E 11 11 1F 11 11 11 03
        02 0E 11 10 10 10 11 0E 00
        00 1F 10 10 1E 10 10 1F 03
        00 10 10 12 1C 10 10 1F 00
        02 11 19 15 13 11 11 11 00
        02 0E 11 11 11 11 11 0E 00
        02 0F 10 10 0E 01 01 1E 00
        02 1F 01 02 04 08 10 1F 00
        04 1F 01 02 04 08 10 1F 00

        00 00 00 0E 01 0F 11 0F 03
        00 02 04 0E 10 10 11 0E 00
        00 00 00 0E 11 1F 10 0E 03
        00 0C 04 06 0C 04 04 0E 00
        00 02 04 16 19 11 11 11 00
        00 02 04 0E 11 11 11 0E 00
        00 02 04 0F 10 0E 01 1E 00
        00 02 04 1F 02 04 08 1F 00
        00 04 00 1F 02 04 08 1F 00

        00 06 09 09 06 00 00 00 00
        00 04 04 1F 04 04 00 1F 00
        00 00 11 0A 04 0A 11 00 00
        00 00 04 00 1F 00 04 00 00
        00 0E 11 11 11 11 0A 1B 00
        00 00 00 11 11 11 1E 10 10
        00 07 08 1E 08 1E 08 07 00
        00 06 09 08 1C 08 08 1F 00
        00 00 00 00 1F 00 00 00 00
    `

    // ========================================
    // POLISH CHARACTER DECODER
    // ========================================

    //% blockHidden=true
    export function fontDecodeText(
        value: string
    ): string {

        let result = ""
        let i = 0

        while (i < value.length) {

            let character = value.charAt(i)

            if (
                character == "~" &&
                i + 1 < value.length
            ) {

                let next = value.charAt(i + 1)

                if (next == "~") {

                    result += "~"
                    i += 2
                    continue
                }

                let index =
                    polishCharacters.indexOf(next)

                if (index >= 0) {

                    result += String.fromCharCode(
                        128 + index
                    )

                    i += 2
                    continue
                }
            }

            result += character
            i++
        }

        return result
    }

    // ========================================
    // GLYPH INDEX
    // ========================================

    //% blockHidden=true
    export function fontGlyphIndex(
        character: string
    ): number {

        if (character.length == 0) return 0

        let code = character.charCodeAt(0)

        if (code >= 128 && code <= 145) {

            return polishStart + code - 128
        }

        switch (code) {

            case 4:
                return polishStart

            case 6:
                return polishStart + 1

            case 24:
                return polishStart + 2

            case 211:
                return polishStart + 5

            case 5:
                return polishStart + 9

            case 7:
                return polishStart + 10

            case 25:
                return polishStart + 11

            case 243:
                return polishStart + 14
        }

        let index = fontCharacters.indexOf(
            character.charAt(0)
        )

        if (index >= 0) return index

        for (
            let i = 0;
            i < specialCodes.length;
            i++
        ) {

            if (code == specialCodes[i]) {

                return specialStart + i
            }
        }

        return fontCharacters.indexOf("?")
    }

    // ========================================
    // GLYPH ROW ACCESS
    // ========================================

    //% blockHidden=true
    export function fontGlyphRow(
        character: string,
        row: number
    ): number {

        if (row < 0 || row >= FONT_HEIGHT) {

            return 0
        }

        let index = fontGlyphIndex(character)

        let address =
            index * FONT_HEIGHT + row

        if (
            address < 0 ||
            address >= fontBitmap.length
        ) {

            return 0
        }

        return fontBitmap[address]
    }

    // ========================================
    // GLYPH ACCESS
    // ========================================

    //% blockHidden=true
    export function fontGlyph(
        character: string
    ): number[] {

        let glyph: number[] = []

        for (let y = 0; y < FONT_HEIGHT; y++) {

            glyph.push(
                fontGlyphRow(character, y)
            )
        }

        return glyph
    }

    // ========================================
    // PROPORTIONAL FONT WIDTH
    // ========================================

    //% blockHidden=true
    export function fontGlyphLeft(
        character: string
    ): number {

        if (character == " ") return 0

        let index = fontGlyphIndex(character)

        let address = index * FONT_HEIGHT

        for (let x = 0; x < FONT_WIDTH; x++) {

            let mask = 1 << (4 - x)

            for (
                let y = 0;
                y < FONT_HEIGHT;
                y++
            ) {

                if (
                    (fontBitmap[address + y] & mask)
                    != 0
                ) {

                    return x
                }
            }
        }

        return 0
    }

    //% blockHidden=true
    export function fontGlyphRight(
        character: string
    ): number {

        if (character == " ") return 2

        let index = fontGlyphIndex(character)

        let address = index * FONT_HEIGHT

        for (
            let x = FONT_WIDTH - 1;
            x >= 0;
            x--
        ) {

            let mask = 1 << (4 - x)

            for (
                let y = 0;
                y < FONT_HEIGHT;
                y++
            ) {

                if (
                    (fontBitmap[address + y] & mask)
                    != 0
                ) {

                    return x
                }
            }
        }

        return 2
    }

    // ========================================
    // FONT DIMENSIONS
    // ========================================

    //% blockHidden=true
    export function fontBaseWidth(
        font: LCDFont
    ): number {

        switch (font) {

            case LCDFont.Standard:
                return 8

            case LCDFont.Large:
                return 12

            case LCDFont.Digital:
                return 8

            default:
                return FONT_WIDTH
        }
    }

    //% blockHidden=true
    export function fontBaseHeight(
        font: LCDFont
    ): number {

        switch (font) {

            case LCDFont.Standard:
                return 12

            case LCDFont.Large:
                return 16

            case LCDFont.Digital:
                return 14

            default:
                return FONT_HEIGHT
        }
    }

    //% blockHidden=true
    export function fontBitmapHeight(): number {

        return FONT_HEIGHT
    }

    // ========================================
    // FONT DATA TEST
    // ========================================

    //% blockHidden=true
    export function fontDataValid(): boolean {

        let count =
            fontCharacters.length +
            polishCharacters.length +
            specialCodes.length

        if (
            fontBitmap.length !=
            count * FONT_HEIGHT
        ) {

            return false
        }

        for (
            let i = 0;
            i < fontBitmap.length;
            i++
        ) {

            if (fontBitmap[i] > 31) {

                return false
            }
        }

        return font8x12Valid(count) && font12x16Valid(count)
    }
}