# ST7735S LCD 1.8" 160×128 – MakeCode micro:bit V2

Biblioteka do obsługi kolorowego wyświetlacza LCD 1.8"
160×128 pikseli ze sterownikiem ST7735S oraz zewnętrzną
pamięcią SRAM 23LC1024.

## Funkcje biblioteki

- Obsługa kolorów RGB565.
- Wypełnianie i czyszczenie ekranu.
- Rysowanie i przesuwanie pikseli.
- Rysowanie linii o regulowanej grubości.
- Prostokąty i kwadraty z zaokrąglonymi narożnikami.
- Okręgi, koła, elipsy i trójkąty.
- Figury wypełnione oraz kontury.
- Trzy niezależne pamięci graficzne.
- Maski przezroczystości.
- Wyświetlanie całych obrazów i ich fragmentów.
- Wyświetlanie zmienionych obszarów.
- Przywracanie tła.
- Regulowana częstotliwość SPI.
- Bloki MakeCode w języku polskim i angielskim.

## Podłączenie

| Sygnał | micro:bit |
|--------|-----------|
| MOSI | P15 |
| MISO | P14 |
| SCK | P13 |
| LCD CS | P16 |
| LCD DC | P12 |
| LCD RESET | P8 |
| SRAM CS | P2 |

## Pamięć graficzna

Zewnętrzna pamięć SRAM 23LC1024 ma pojemność 128 KiB.

| Obszar | Pojemność |
|--------|-----------|
| Pamięć obrazu 1 | 40960 B |
| Pamięć obrazu 2 | 40960 B |
| Pamięć obrazu 3 | 40960 B |
| Maska przezroczystości 1 | 2560 B |
| Maska przezroczystości 2 | 2560 B |
| Maska przezroczystości 3 | 2560 B |
| Obszar diagnostyczny | 512 B |

Obiekty graficzne można rysować bezpośrednio na ekranie
lub w jednej z trzech pamięci.

## Wydajność – wersja 0.0.5

Wyniki pomiarów na BBC micro:bit V2:

| Operacja | SPI 16 MHz | SPI 32 MHz |
|----------|------------|------------|
| Wypełnienie ekranu | 27,5 ms | 17,3 ms |
| Zapis pełnego obrazu do SRAM | 34,1 ms | 23,2 ms |
| Wyświetlenie obrazu z SRAM | 67,3 ms | 47,0 ms |
| Rysowanie 1000 pikseli w tej samej pozycji | 303,6 ms | 303,4 ms |
| Test figur geometrycznych | 206,2 ms | 202,0 ms |
| Test obrazu z przezroczystością | 192,5 ms | 181,9 ms |

Domyślna częstotliwość SPI: 16 MHz.

Tryb 32 MHz został przetestowany pomyślnie, jednak
przekracza katalogową częstotliwość pamięci SRAM.
Należy traktować go jako tryb eksperymentalny.

## Instalacja

W Microsoft MakeCode wybierz Rozszerzenia i wpisz:

https://github.com/pawelkasprowicz/pxt-st7735s-1-8-inch-160x128

## Przykład – MakeCode Python

```python
LCD18.initialize()
LCD18.fill(LCDTarget.SCREEN, 0x0000FF)
basic.pause(1000)
LCD18.fill(LCDTarget.SCREEN, 0xFF0000)
