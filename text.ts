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

enum LCDTextBackground {
    //% block="transparent"
    //% block.loc.pl="przezroczyste"
    Transparent = 0,

    //% block="solid"
    //% block.loc.pl="jednolite"
    Solid = 1
}

enum LCDTextRotation {
    //% block="0°"
    Deg0 = 0,

    //% block="45°"
    Deg45 = 45,

    //% block="90°"
    Deg90 = 90,

    //% block="135°"
    Deg135 = 135,

    //% block="180°"
    Deg180 = 180,

    //% block="225°"
    Deg225 = 225,

    //% block="270°"
    Deg270 = 270,

    //% block="315°"
    Deg315 = 315
}

enum LCDTextUnderline {
    //% block="no"
    //% block.loc.pl="nie"
    No = 0,

    //% block="yes"
    //% block.loc.pl="tak"
    Yes = 1
}

namespace LCD18 {

    // ========================================
    // TEXT ENGINE v0.0.7
    // POLISH CHARACTER SUPPORT
    // ========================================

    function textScaleValue(scale: number): number {
        return Math.max(1, Math.min(16, Math.floor(scale)))
    }

    function textSpacingValue(spacing: number): number {
        return Math.max(0, Math.min(32, Math.floor(spacing)))
    }

    function textIsBold(style: LCDTextStyle): boolean {
        return style == LCDTextStyle.Bold ||
            style == LCDTextStyle.BoldItalic
    }

    function textIsItalic(style: LCDTextStyle): boolean {
        return style == LCDTextStyle.Italic ||
            style == LCDTextStyle.BoldItalic
    }

    function textCharacterWidth(
        character: string,
        font: LCDFont
    ): number {

        if (font == LCDFont.Proportional) {

            return fontGlyphRight(character) -
                fontGlyphLeft(character) + 1
        }

        return fontBaseWidth(font)
    }

    function textItalicExtra(
        height: number,
        style: LCDTextStyle
    ): number {

        if (textIsItalic(style)) {
            return Math.floor((height - 1) / 4)
        }

        return 0
    }

    // ========================================
    // INTERNAL TEXT WIDTH
    // ========================================

    function textDecodedWidth(
        value: string,
        font: LCDFont,
        scale: number,
        spacing: number,
        style: LCDTextStyle
    ): number {

        if (value.length == 0) return 0

        let width = 0

        for (let i = 0; i < value.length; i++) {

            width += textCharacterWidth(
                value.charAt(i),
                font
            ) * scale

            if (textIsBold(style)) {
                width += scale
            }

            if (i < value.length - 1) {
                width += spacing
            }
        }

        width += textItalicExtra(
            fontBaseHeight(font) * scale,
            style
        )

        return width
    }

    // ========================================
    // TEXT WIDTH
    // ========================================

    /**
     * Calculate text width in pixels.
     * Polish letters: ~a=ą, ~c=ć, ~e=ę, ~l=ł,
     * ~n=ń, ~o=ó, ~s=ś, ~x=ź, ~z=ż.
     * Use uppercase letters for uppercase Polish characters.
     * Type tilde using Shift + the key below Esc.
     * Use ~~ to display a tilde.
     */
    //% block="text width $value (Polish: ~a ~c ~e...) font $font || scale $scale spacing $spacing style $style"
    //% block.loc.pl="szerokość tekstu $value (polskie znaki: ~a ~c ~e...) czcionka $font || skala $scale odstęp $spacing styl $style"
    //% blockId=lcd18_text_width
    //% value.defl="Hello"
    //% font.defl=LCDFont.Small
    //% scale.defl=1
    //% scale.min=1 scale.max=16
    //% spacing.defl=1
    //% spacing.min=0 spacing.max=32
    //% style.defl=LCDTextStyle.Normal
    //% expandableArgumentMode="toggle"
    //% group="Text"
    //% weight=90
    export function textWidth(
        value: string,
        font: LCDFont,
        scale: number = 1,
        spacing: number = 1,
        style: LCDTextStyle = LCDTextStyle.Normal
    ): number {

        scale = textScaleValue(scale)
        spacing = textSpacingValue(spacing)

        return textDecodedWidth(
            fontDecodeText(value),
            font,
            scale,
            spacing,
            style
        )
    }

    // ========================================
    // TEXT HEIGHT
    // ========================================

    //% block="text height font $font || scale $scale underline $underline"
    //% block.loc.pl="wysokość tekstu czcionka $font || skala $scale podkreślenie $underline"
    //% blockId=lcd18_text_height
    //% font.defl=LCDFont.Small
    //% scale.defl=1
    //% scale.min=1 scale.max=16
    //% underline.defl=LCDTextUnderline.No
    //% expandableArgumentMode="toggle"
    //% group="Text"
    //% weight=89
    export function textHeight(
        font: LCDFont,
        scale: number = 1,
        underline: LCDTextUnderline = LCDTextUnderline.No
    ): number {

        scale = textScaleValue(scale)

        let height = fontBaseHeight(font) * scale

        if (underline == LCDTextUnderline.Yes) {
            height += 2 * scale
        }

        return height
    }

    // ========================================
    // SEVEN SEGMENT FONT
    // ========================================

    function textDigitalMask(character: string): number {

        switch (character) {

            case "0": return 63
            case "1": return 6
            case "2": return 91
            case "3": return 79
            case "4": return 102
            case "5": return 109
            case "6": return 125
            case "7": return 7
            case "8": return 127
            case "9": return 111

            case "A":
            case "a": return 119

            case "B":
            case "b": return 124

            case "C":
            case "c": return 57

            case "D":
            case "d": return 94

            case "E":
            case "e": return 121

            case "F":
            case "f": return 113

            case "H":
            case "h": return 118

            case "L":
            case "l": return 56

            case "P":
            case "p": return 115

            case "-":
            case "−": return 64

            case " ": return 0

            default: return -1
        }
    }

    function textDigitalPixel(
        character: string,
        glyph: number[],
        x: number,
        y: number
    ): boolean {

        if (x < 0 || x >= 8 ||
            y < 0 || y >= 14) {
            return false
        }

        // Decimal point
        if (character == ".") {
            return x >= 6 && y >= 12
        }

        // Comma
        if (character == ",") {
            return (x >= 6 && y >= 11 && y <= 12) ||
                (x == 5 && y == 13)
        }

        // Colon
        if (character == ":") {
            return x >= 3 && x <= 4 &&
                ((y >= 3 && y <= 4) ||
                    (y >= 9 && y <= 10))
        }

        let mask = textDigitalMask(character)

        // Fallback for Polish letters
        // and other unsupported characters
        if (mask < 0) {

            let gx = Math.floor(x * 5 / 8)

            let gy = Math.floor(
                y * fontBitmapHeight() / 14
            )

            return (glyph[gy] &
                (1 << (4 - gx))) != 0
        }

        // A - top
        if ((mask & 1) != 0) {

            if (y == 0 &&
                x >= 2 && x <= 5) return true

            if (y == 1 &&
                x >= 1 && x <= 6) return true
        }

        // B - upper right
        if ((mask & 2) != 0) {

            if (x == 7 &&
                y >= 2 && y <= 5) return true

            if (x == 6 &&
                y >= 1 && y <= 6) return true
        }

        // C - lower right
        if ((mask & 4) != 0) {

            if (x == 7 &&
                y >= 8 && y <= 11) return true

            if (x == 6 &&
                y >= 7 && y <= 12) return true
        }

        // D - bottom
        if ((mask & 8) != 0) {

            if (y == 12 &&
                x >= 1 && x <= 6) return true

            if (y == 13 &&
                x >= 2 && x <= 5) return true
        }

        // E - lower left
        if ((mask & 16) != 0) {

            if (x == 0 &&
                y >= 8 && y <= 11) return true

            if (x == 1 &&
                y >= 7 && y <= 12) return true
        }

        // F - upper left
        if ((mask & 32) != 0) {

            if (x == 0 &&
                y >= 2 && y <= 5) return true

            if (x == 1 &&
                y >= 1 && y <= 6) return true
        }

        // G - middle
        if ((mask & 64) != 0) {

            if ((y == 6 || y == 7) &&
                x >= 2 && x <= 5) return true
        }

        return false
    }

    // ========================================
    // FONT PIXEL
    // ========================================

    function textFontPixel(
        character: string,
        glyph: number[],
        font: LCDFont,
        x: number,
        y: number,
        width: number,
        height: number,
        glyphLeft: number
    ): boolean {

        if (font == LCDFont.Digital) {

            return textDigitalPixel(
                character,
                glyph,
                x,
                y
            )
        }

        if (font == LCDFont.Standard || font == LCDFont.Large) {
            if (x < 0 || x >= width || y < 0 || y >= height) return false
            return (glyph[y] & (1 << (width - 1 - x))) != 0
        }

        let gx = 0

        if (font == LCDFont.Proportional) {
            gx = x + glyphLeft
        } else {
            gx = Math.floor(x * 5 / width)
        }

        let gy = Math.floor(y * fontBitmapHeight() / height)

        if (gx < 0 || gx >= 5 ||
            gy < 0 || gy >= fontBitmapHeight()) return false

        return (glyph[gy] & (1 << (4 - gx))) != 0
    }

    // ========================================
    // ROTATED RECTANGLE
    // ========================================

    function textRotatedRectangle(
        originX: number,
        originY: number,
        x: number,
        y: number,
        width: number,
        height: number,
        color: number,
        rotation: LCDTextRotation,
        target: LCDTarget
    ): void {

        if (width <= 0 || height <= 0) return

        if (rotation == LCDTextRotation.Deg0) {

            fastRectangle(
                originX + x,
                originY + y,
                width,
                height,
                color,
                target
            )

            return
        }

        if (rotation == LCDTextRotation.Deg90) {

            fastRectangle(
                originX - y - height + 1,
                originY + x,
                height,
                width,
                color,
                target
            )

            return
        }

        if (rotation == LCDTextRotation.Deg180) {

            fastRectangle(
                originX - x - width + 1,
                originY - y - height + 1,
                width,
                height,
                color,
                target
            )

            return
        }

        if (rotation == LCDTextRotation.Deg270) {

            fastRectangle(
                originX + y,
                originY - x - width + 1,
                height,
                width,
                color,
                target
            )

            return
        }

        let angle = rotation * Math.PI / 180

        let c = Math.cos(angle)
        let s = Math.sin(angle)

        let ax = x * c - y * s
        let ay = x * s + y * c

        let bx = (x + width) * c - y * s
        let by = (x + width) * s + y * c

        let cx = x * c - (y + height) * s
        let cy = x * s + (y + height) * c

        let dx = (x + width) * c -
            (y + height) * s

        let dy = (x + width) * s +
            (y + height) * c

        let minX = Math.floor(
            Math.min(Math.min(ax, bx), Math.min(cx, dx))
        )

        let maxX = Math.ceil(
            Math.max(Math.max(ax, bx), Math.max(cx, dx))
        )

        let minY = Math.floor(
            Math.min(Math.min(ay, by), Math.min(cy, dy))
        )

        let maxY = Math.ceil(
            Math.max(Math.max(ay, by), Math.max(cy, dy))
        )

        minX = Math.max(minX, -originX)
        minY = Math.max(minY, -originY)

        maxX = Math.min(
            maxX,
            screenWidth() - 1 - originX
        )

        maxY = Math.min(
            maxY,
            screenHeight() - 1 - originY
        )

        for (let yy = minY; yy <= maxY; yy++) {

            let run = -1
            let active = false

            for (let xx = minX; xx <= maxX; xx++) {

                let sx = xx * c + yy * s
                let sy = -xx * s + yy * c

                let inside =
                    sx >= x - 0.5 &&
                    sx < x + width - 0.5 &&
                    sy >= y - 0.5 &&
                    sy < y + height - 0.5

                if (inside && !active) {

                    run = xx
                    active = true
                }

                if (!inside && active) {

                    fastHorizontal(
                        originX + run,
                        originY + yy,
                        xx - run,
                        color,
                        target
                    )

                    active = false
                }
            }

            if (active) {

                fastHorizontal(
                    originX + run,
                    originY + yy,
                    maxX - run + 1,
                    color,
                    target
                )
            }
        }
    }

    // ========================================
    // DRAW SINGLE GLYPH
    // ========================================

    // Lazy cache for the seven-segment masks (128 masks x 14 rows).
    let textDigitalRows: Buffer = null
    let textDigitalReady: Buffer = null

    function textCachedDigitalRow(character: string, glyph: number[], y: number): number {
        let mask = textDigitalMask(character)
        if (mask < 0 || character == "." || character == "," || character == ":") {
            let bits = 0
            for (let x = 0; x < 8; x++) {
                if (textDigitalPixel(character, glyph, x, y)) bits |= 1 << x
            }
            return bits
        }
        if (!textDigitalRows) {
            textDigitalRows = pins.createBuffer(128 * 14)
            textDigitalReady = pins.createBuffer(128)
        }
        if (!textDigitalReady[mask]) {
            for (let row = 0; row < 14; row++) {
                let bits = 0
                for (let x = 0; x < 8; x++) {
                    if (textDigitalPixel(character, glyph, x, row)) bits |= 1 << x
                }
                textDigitalRows[mask * 14 + row] = bits
            }
            textDigitalReady[mask] = 1
        }
        return textDigitalRows[mask * 14 + y]
    }

    function textDrawGlyph(
        character: string,
        originX: number,
        originY: number,
        offsetX: number,
        font: LCDFont,
        color: number,
        scale: number,
        style: LCDTextStyle,
        rotation: LCDTextRotation,
        target: LCDTarget
    ): void {

        let glyph = fontGlyph(character)
        if (font == LCDFont.Standard || font == LCDFont.Large) {
            glyph = []
            let index = fontGlyphIndex(character)
            for (let row = 0; row < fontBaseHeight(font); row++) {
                if (font == LCDFont.Standard) {
                    glyph.push(font8x12Row(index, row))
                } else {
                    glyph.push(font12x16Row(index, row))
                }
            }
        }

        let width = textCharacterWidth(character, font)
        let height = fontBaseHeight(font)

        let glyphLeft = 0

        if (font == LCDFont.Proportional) {
            glyphLeft = fontGlyphLeft(character)
        }

        let bold = textIsBold(style)
        let italic = textIsItalic(style)

        // Cache source rows as bit masks; evaluate each source pixel once.
        let rows: number[] = []
        for (let yy = 0; yy < height; yy++) {
            if (font == LCDFont.Digital) {
                rows.push(textCachedDigitalRow(character, glyph, yy))
                continue
            }
            let bits = 0
            for (let xx = 0; xx < width; xx++) {
                if (textFontPixel(character, glyph, font, xx, yy,
                    width, height, glyphLeft)) bits |= 1 << xx
            }
            rows.push(bits)
        }

        let totalHeight = height * scale
        let yy = 0
        while (yy < totalHeight) {
            let bits = rows[Math.floor(yy / scale)]
            let shift = italic ? Math.floor((totalHeight - 1 - yy) / 4) : 0
            let end = yy + 1
            // Identical adjacent rows can share one LCD window.
            // Keep the original rasterization for diagonal rotations.
            if (rotation % 90 == 0) {
                while (end < totalHeight &&
                    rows[Math.floor(end / scale)] == bits &&
                    (!italic || Math.floor((totalHeight - 1 - end) / 4) == shift)) {
                    end++
                }
            }
            let xx = 0
            while (xx < width) {
                if ((bits & (1 << xx)) == 0) {
                    xx++
                } else {
                    let start = xx
                    while (xx < width && (bits & (1 << xx)) != 0) xx++
                    let runWidth = (xx - start) * scale + (bold ? scale : 0)
                    textRotatedRectangle(originX, originY,
                        offsetX + start * scale + shift, yy,
                        runWidth, end - yy, color, rotation, target)
                }
            }
            yy = end
        }
    }

    // ========================================
    // INTERNAL DRAW TEXT
    // ========================================

    // Reverse the native MSB-left row into the renderer's LSB-left format.
    function textReverseRow(bits: number, width: number): number {
        bits = ((bits & 0x5555) << 1) | ((bits >> 1) & 0x5555)
        bits = ((bits & 0x3333) << 2) | ((bits >> 2) & 0x3333)
        bits = ((bits & 0x0F0F) << 4) | ((bits >> 4) & 0x0F0F)
        bits = ((bits & 255) << 8) | ((bits >> 8) & 255)
        return bits >> (16 - width)
    }

    function textPrepareRows(character: string, font: LCDFont): number[] {
        let rows: number[] = []
        let height = fontBaseHeight(font)
        let index = fontGlyphIndex(character)
        if (font == LCDFont.Standard || font == LCDFont.Large) {
            let width = fontBaseWidth(font)
            for (let y = 0; y < height; y++) {
                let bits = font == LCDFont.Standard ? font8x12Row(index, y) : font12x16Row(index, y)
                rows.push(textReverseRow(bits, width))
            }
        } else if (font == LCDFont.Digital) {
            let glyph = fontGlyph(character)
            for (let y = 0; y < height; y++) rows.push(textCachedDigitalRow(character, glyph, y))
        } else {
            let glyph = fontGlyph(character)
            let left = font == LCDFont.Proportional ? fontGlyphLeft(character) : 0
            let width = textCharacterWidth(character, font)
            for (let y = 0; y < height; y++) {
                let bits = textReverseRow(glyph[y], 5)
                rows.push((bits >> left) & ((1 << width) - 1))
            }
        }
        return rows
    }

    function textBuffered(value: string, x: number, y: number, width: number, height: number,
        font: LCDFont, color: number, target: LCDTarget, scale: number,
        style: LCDTextStyle, background: LCDTextBackground, backgroundColor: number,
        spacing: number, underline: LCDTextUnderline): void {
        let left = Math.max(0, x)
        let top = Math.max(0, y)
        let right = Math.min(screenWidth(), x + width)
        let bottom = Math.min(screenHeight(), y + height)
        let w = right - left
        if (w <= 0 || bottom <= top) return
        let bold = textIsBold(style)
        let italic = textIsItalic(style)
        let gh = fontBaseHeight(font) * scale
        let solid = background == LCDTextBackground.Solid
        let started = control.micros()
        let rows: number[][] = []
        let widths: number[] = []
        let offsets: number[] = []
        let offset = 0
        for (let i = 0; i < value.length; i++) {
            let ch = value.charAt(i)
            let cw = textCharacterWidth(ch, font)
            if (x + offset + cw * scale + (bold ? scale : 0) + textItalicExtra(gh, style) > left && x + offset < right) {
                rows.push(textPrepareRows(ch, font))
                widths.push(cw)
                offsets.push(offset)
            }
            offset += cw * scale + (bold ? scale : 0) + spacing
            if (x + offset >= right) break
        }
        profileTextPhase(0, control.micros() - started)
        for (let sy = top; sy < bottom; sy += 8) {
            started = control.micros()
            let h = Math.min(8, bottom - sy)
            let ink = pins.createBuffer(w * h)
            for (let r = 0; r < h; r++) {
                let yy = sy + r - y
                if (yy < gh) {
                    let shift = italic ? Math.floor((gh - 1 - yy) / 4) : 0
                    for (let i = 0; i < rows.length; i++) {
                        let bits = rows[i][Math.floor(yy / scale)]
                        let base = x + offsets[i] + shift - left
                        if (scale == 1 && !bold && base >= 0 && base + widths[i] <= w) {
                            let pos = r * w + base
                            for (let j = 0; j < widths[i]; j++) {
                                if (bits & (1 << j)) ink[pos + j] = 1
                            }
                            continue
                        }
                        for (let j = 0; j < widths[i]; j++) {
                            if ((bits & (1 << j)) == 0) continue
                            let a = Math.max(0, x + offsets[i] + shift + j * scale - left)
                            let b = Math.min(w, x + offsets[i] + shift + (j + 1) * scale + (bold ? scale : 0) - left)
                            for (let k = a; k < b; k++) ink[r * w + k] = 1
                        }
                    }
                } else if (underline == LCDTextUnderline.Yes && yy >= gh + scale) {
                    for (let k = 0; k < w; k++) ink[r * w + k] = 1
                }
            }
            profileTextPhase(1, control.micros() - started)
            started = control.micros()
            textWriteStrip(left, sy, w, h, ink, color, solid, backgroundColor, target)
            profileTextPhase(2, control.micros() - started)
        }
    }

    function textDrawDecoded(
        value: string,
        x: number,
        y: number,
        font: LCDFont,
        color: number,
        target: LCDTarget,
        scale: number,
        style: LCDTextStyle,
        background: LCDTextBackground,
        backgroundColor: number,
        anchor: LCDShapeAnchor,
        rotation: LCDTextRotation,
        spacing: number,
        underline: LCDTextUnderline
    ): void {

        if (value.length == 0) return

        x = Math.floor(x)
        y = Math.floor(y)

        scale = textScaleValue(scale)
        spacing = textSpacingValue(spacing)

        let width = textDecodedWidth(
            value,
            font,
            scale,
            spacing,
            style
        )

        let height = textHeight(
            font,
            scale,
            underline
        )

        if (anchor == LCDShapeAnchor.Center) {

            let angle = rotation * Math.PI / 180

            let cx = (width - 1) / 2
            let cy = (height - 1) / 2

            x -= Math.round(
                cx * Math.cos(angle) -
                cy * Math.sin(angle)
            )

            y -= Math.round(
                cx * Math.sin(angle) +
                cy * Math.cos(angle)
            )
        }

        if (rotation == LCDTextRotation.Deg0 && target == LCDTarget.Screen &&
            background == LCDTextBackground.Transparent && scale == 1 &&
            style == LCDTextStyle.Normal && underline == LCDTextUnderline.No &&
            font >= LCDFont.Small && font <= LCDFont.Proportional) {
            profileTextPhase(3, 0)
            let started = control.micros()
            let fg = textRectBegin(color)
            if (fg < 0) return
            let px = x
            for (let i = 0; i < value.length; i++) {
                let ch = value.charAt(i)
                let index = fontGlyphIndex(ch)
                if (font == LCDFont.Digital && textDigitalMask(ch) == 64) index = fontGlyphIndex("-")
                let cw = fontRectWidth(font, index)
                if (px >= screenWidth()) break
                if (px + cw > 0) fontRectDraw(font, index, px, y, fg)
                px += cw + spacing
            }
            textRectEnd()
            profileTextPhase(2, control.micros() - started)
            return
        }

        if (rotation == LCDTextRotation.Deg0) {
            profileTextPhase(3, 0)
            textBuffered(value, x, y, width, height, font, color, target, scale,
                style, background, backgroundColor, spacing, underline)
            return
        }
        profileTextPhase(4, 0)

        if (background == LCDTextBackground.Solid) {

            textRotatedRectangle(
                x,
                y,
                0,
                0,
                width,
                height,
                backgroundColor,
                rotation,
                target
            )
        }

        let offset = 0

        for (let i = 0; i < value.length; i++) {

            let character = value.charAt(i)

            textDrawGlyph(
                character,
                x,
                y,
                offset,
                font,
                color,
                scale,
                style,
                rotation,
                target
            )

            offset += textCharacterWidth(
                character,
                font
            ) * scale

            if (textIsBold(style)) {
                offset += scale
            }

            offset += spacing
        }

        if (underline == LCDTextUnderline.Yes) {

            textRotatedRectangle(
                x,
                y,
                0,
                fontBaseHeight(font) * scale + scale,
                width,
                scale,
                color,
                rotation,
                target
            )
        }
    }

    // ========================================
    // SHOW TEXT
    // ========================================

    /**
     * Display text on the LCD or in memory.
     * Polish letters: ~a=ą, ~c=ć, ~e=ę, ~l=ł,
     * ~n=ń, ~o=ó, ~s=ś, ~x=ź, ~z=ż.
     * Uppercase: ~A=Ą, ~C=Ć, ~E=Ę, ~L=Ł,
     * ~N=Ń, ~O=Ó, ~S=Ś, ~X=Ź, ~Z=Ż.
     * Type ~ using Shift + the key below Esc.
     * Use ~~ to display a tilde.
     *
     * Polskie znaki: wpisz tyldę przed literą.
     * Tylda: Shift + klawisz pod Esc.
     * Przykład: ~L~o~d~z nie jest poprawnym zapisem.
     * Łódź zapisujemy jako ~L~od~x.
     */
    //% block="show text $value (Polish: ~a ~c ~e ~l ~n ~o ~s ~x ~z) X $x Y $y font $font color $color to $target || scale $scale style $style background $background background color $backgroundColor anchor $anchor rotation $rotation spacing $spacing underline $underline"
    //% block.loc.pl="wyświetl tekst $value (polskie znaki: ~a ~c ~e ~l ~n ~o ~s ~x ~z) X $x Y $y czcionka $font kolor $color w $target || skala $scale styl $style tło $background kolor tła $backgroundColor punkt odniesienia $anchor obrót $rotation odstęp $spacing podkreślenie $underline"
    //% blockId=lcd18_show_text
    //% value.defl="Hello"
    //% x.defl=10 y.defl=10
    //% font.defl=LCDFont.Small
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% target.defl=LCDTarget.Screen
    //% scale.defl=1
    //% scale.min=1 scale.max=16
    //% style.defl=LCDTextStyle.Normal
    //% background.defl=LCDTextBackground.Transparent
    //% backgroundColor.shadow="colorNumberPicker"
    //% backgroundColor.defl=0x000000
    //% anchor.defl=LCDShapeAnchor.TopLeft
    //% rotation.defl=LCDTextRotation.Deg0
    //% spacing.defl=1
    //% spacing.min=0 spacing.max=32
    //% underline.defl=LCDTextUnderline.No
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Text"
    //% weight=100
    export function showText(
        value: string,
        x: number,
        y: number,
        font: LCDFont,
        color: number,
        target: LCDTarget,
        scale: number = 1,
        style: LCDTextStyle = LCDTextStyle.Normal,
        background: LCDTextBackground = LCDTextBackground.Transparent,
        backgroundColor: number = 0x000000,
        anchor: LCDShapeAnchor = LCDShapeAnchor.TopLeft,
        rotation: LCDTextRotation = LCDTextRotation.Deg0,
        spacing: number = 1,
        underline: LCDTextUnderline = LCDTextUnderline.No
    ): void {

        textDrawDecoded(
            fontDecodeText(value),
            x,
            y,
            font,
            color,
            target,
            scale,
            style,
            background,
            backgroundColor,
            anchor,
            rotation,
            spacing,
            underline
        )
    }

    // ========================================
    // NUMBER FORMATTING
    // ========================================

    function textFormatNumber(
        value: number,
        decimals: number
    ): string {

        decimals = Math.max(
            0,
            Math.min(6, Math.floor(decimals))
        )

        let factor = 1

        for (let i = 0; i < decimals; i++) {
            factor *= 10
        }

        let negative = value < 0

        let rounded = Math.round(
            Math.abs(value) * factor
        )

        let whole = Math.floor(rounded / factor)

        let result = "" + whole

        if (decimals > 0) {

            let fraction = "" + (rounded % factor)

            while (fraction.length < decimals) {
                fraction = "0" + fraction
            }

            result += "." + fraction
        }

        if (negative && rounded != 0) {
            result = "-" + result
        }

        return result
    }

    // ========================================
    // SHOW NUMBER
    // ========================================

    //% block="show number $value X $x Y $y font $font color $color to $target || decimals $decimals scale $scale style $style background $background background color $backgroundColor anchor $anchor rotation $rotation spacing $spacing underline $underline"
    //% block.loc.pl="wyświetl liczbę $value X $x Y $y czcionka $font kolor $color w $target || miejsca po przecinku $decimals skala $scale styl $style tło $background kolor tła $backgroundColor punkt odniesienia $anchor obrót $rotation odstęp $spacing podkreślenie $underline"
    //% blockId=lcd18_show_number
    //% value.defl=123
    //% x.defl=10 y.defl=10
    //% font.defl=LCDFont.Digital
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% target.defl=LCDTarget.Screen
    //% decimals.defl=0
    //% decimals.min=0 decimals.max=6
    //% scale.defl=1
    //% scale.min=1 scale.max=16
    //% style.defl=LCDTextStyle.Normal
    //% background.defl=LCDTextBackground.Transparent
    //% backgroundColor.shadow="colorNumberPicker"
    //% backgroundColor.defl=0x000000
    //% anchor.defl=LCDShapeAnchor.TopLeft
    //% rotation.defl=LCDTextRotation.Deg0
    //% spacing.defl=1
    //% spacing.min=0 spacing.max=32
    //% underline.defl=LCDTextUnderline.No
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Text"
    //% weight=99
    export function showNumber(
        value: number,
        x: number,
        y: number,
        font: LCDFont,
        color: number,
        target: LCDTarget,
        decimals: number = 0,
        scale: number = 1,
        style: LCDTextStyle = LCDTextStyle.Normal,
        background: LCDTextBackground = LCDTextBackground.Transparent,
        backgroundColor: number = 0x000000,
        anchor: LCDShapeAnchor = LCDShapeAnchor.TopLeft,
        rotation: LCDTextRotation = LCDTextRotation.Deg0,
        spacing: number = 1,
        underline: LCDTextUnderline = LCDTextUnderline.No
    ): void {

        showText(
            textFormatNumber(value, decimals),
            x,
            y,
            font,
            color,
            target,
            scale,
            style,
            background,
            backgroundColor,
            anchor,
            rotation,
            spacing,
            underline
        )
    }

    // ========================================
    // SHOW CHARACTER
    // ========================================

    /**
     * Display a single character.
     * Polish letters: ~a=ą, ~c=ć, ~e=ę, ~l=ł,
     * ~n=ń, ~o=ó, ~s=ś, ~x=ź, ~z=ż.
     * Use uppercase letters for uppercase characters.
     * Type ~ using Shift + the key below Esc.
     * Polskie znaki: wpisz tyldę przed literą.
     * Tylda: Shift + klawisz pod Esc.
     */
    //% block="show character $character (Polish: ~a ~c ~e...) X $x Y $y font $font color $color to $target || scale $scale style $style background $background background color $backgroundColor anchor $anchor rotation $rotation underline $underline"
    //% block.loc.pl="wyświetl znak $character (polskie znaki: ~a ~c ~e...) X $x Y $y czcionka $font kolor $color w $target || skala $scale styl $style tło $background kolor tła $backgroundColor punkt odniesienia $anchor obrót $rotation podkreślenie $underline"
    //% blockId=lcd18_show_character
    //% character.defl="A"
    //% x.defl=10 y.defl=10
    //% font.defl=LCDFont.Small
    //% color.shadow="colorNumberPicker"
    //% color.defl=0xFFFFFF
    //% target.defl=LCDTarget.Screen
    //% scale.defl=1
    //% scale.min=1 scale.max=16
    //% style.defl=LCDTextStyle.Normal
    //% background.defl=LCDTextBackground.Transparent
    //% backgroundColor.shadow="colorNumberPicker"
    //% backgroundColor.defl=0x000000
    //% anchor.defl=LCDShapeAnchor.TopLeft
    //% rotation.defl=LCDTextRotation.Deg0
    //% underline.defl=LCDTextUnderline.No
    //% expandableArgumentMode="toggle"
    //% inlineInputMode=external
    //% group="Text"
    //% weight=98
    export function showCharacter(
        character: string,
        x: number,
        y: number,
        font: LCDFont,
        color: number,
        target: LCDTarget,
        scale: number = 1,
        style: LCDTextStyle = LCDTextStyle.Normal,
        background: LCDTextBackground = LCDTextBackground.Transparent,
        backgroundColor: number = 0x000000,
        anchor: LCDShapeAnchor = LCDShapeAnchor.TopLeft,
        rotation: LCDTextRotation = LCDTextRotation.Deg0,
        underline: LCDTextUnderline = LCDTextUnderline.No
    ): void {

        let decoded = fontDecodeText(character)

        if (decoded.length == 0) return

        textDrawDecoded(
            decoded.charAt(0),
            x,
            y,
            font,
            color,
            target,
            scale,
            style,
            background,
            backgroundColor,
            anchor,
            rotation,
            1,
            underline
        )
    }
}