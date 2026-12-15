# ST7735S 1.8 inch LCD 160x128 for micro:bit V2

MakeCode extension for the Waveshare 1.8 inch ST7735S LCD
with 128 KB external SRAM.

English and Polish blocks.

## Features / Funkcje

- 160 x 128 pixel color display
- RGB565 colors
- Fast SPI communication
- Three independent image memories
- Pixel transparency
- Drawing directly on the screen or into memory
- Lines, rectangles, squares, circles, ellipses and triangles
- Five text fonts
- Polish characters
- Text scaling and rotation
- Bold, italic and underlined text
- Transparent or solid text background
- Number formatting
- Background restoration

## Fonts / Czcionki

| Font / Czcionka | Size / Rozmiar |
|---|---|
| Small / Mała | 5 x 9 |
| Standard / Standardowa | 8 x 12 |
| Large / Duża | 12 x 16 |
| Digital / Cyfrowa | 8 x 14 |
| Proportional / Proporcjonalna | Variable x 9 |

## Polish characters / Polskie znaki

Use the tilde (~) before a letter to display Polish characters.

Aby wyświetlić polski znak, wpisz tyldę (~) przed literą.

| Code / Kod | Character / Znak |
|---|---|
| ~a | ą |
| ~c | ć |
| ~e | ę |
| ~l | ł |
| ~n | ń |
| ~o | ó |
| ~s | ś |
| ~x | ź |
| ~z | ż |

Uppercase letters work in the same way.

Wielkie litery działają w taki sam sposób.

Use ~~ to display a single tilde.

Użyj ~~ aby wyświetlić pojedynczą tyldę.

Example / Przykład:

    Za~z~o~l~c g~e~sl~a ja~x~n

Result / Wynik:

    Zażółć gęślą jaźń

## Image memories / Pamięci obrazu

- Screen / Ekran
- Memory 1 / Pamięć 1
- Memory 2 / Pamięć 2
- Memory 3 / Pamięć 3

Each memory stores a complete 160 x 128 RGB565 image
and an independent transparency mask.

Każda pamięć przechowuje pełny obraz 160 x 128
w formacie RGB565 oraz niezależną maskę przezroczystości.

Drawing into memory does not change the screen
until the memory is displayed.

Rysowanie do pamięci nie zmienia zawartości ekranu
do momentu wyświetlenia pamięci.

## Quick start / Szybki start

### MakeCode Python

    LCD18.initialize()
    LCD18.clear(LCDTarget.SCREEN)

    LCD18.show_text(
        "Hello!",
        10, 10,
        LCDFont.STANDARD,
        0xFFFFFF,
        LCDTarget.SCREEN
    )

    LCD18.show_text(
        "Cze~s~c!",
        10, 30,
        LCDFont.LARGE,
        0x00FF00,
        LCDTarget.SCREEN
    )

## Hardware / Sprzęt

| Signal | micro:bit pin |
|---|---|
| SPI MOSI | P15 |
| SPI MISO | P14 |
| SPI SCK | P13 |
| LCD CS | P16 |
| LCD DC | P12 |
| LCD RESET | P8 |
| SRAM CS | P2 |

LCD controller: ST7735S

External SRAM: 23LC1024, 128 KB

Default SPI frequency: 16 MHz.

The optional 32 MHz setting is experimental and exceeds
the rated clock frequency of the SRAM.

Opcjonalne ustawienie 32 MHz jest eksperymentalne
i przekracza znamionową częstotliwość pracy SRAM.

## Version history / Historia wersji

### v0.0.7

- Five text fonts
- Polish characters
- Text styles
- Text scaling and spacing
- Eight text rotation angles
- Text width and height measurement
- Number formatting
- Text rendering into all three image memories
- Optimized transparent text rendering
- Functional tests

## Supported targets

- micro:bit V2
- Microsoft MakeCode
- MakeCode Python
- MakeCode JavaScript
- MakeCode Blocks

## Extension

https://github.com/pawelkasprowicz/pxt-st7735s-1-8-inch-160x128

## Metadata

* for PXT/microbit