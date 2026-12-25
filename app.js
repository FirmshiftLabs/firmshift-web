/* FirmshiftLabs main interactive controller (zero external dependencies). */
(function () {
  var QR_DATA = {"solana":{"size":41,"path":"M4 4h7v1h-7zM14 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM21 4h1v1h-1zM23 4h1v1h-1zM25 4h1v1h-1zM27 4h1v1h-1zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h8v1h-8zM22 5h1v1h-1zM27 5h2v1h-2zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM13 6h2v1h-2zM17 6h1v1h-1zM22 6h2v1h-2zM25 6h4v1h-4zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM13 7h2v1h-2zM17 7h11v1h-11zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM16 8h3v1h-3zM21 8h4v1h-4zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h3v1h-3zM16 9h5v1h-5zM23 9h1v1h-1zM25 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM19 11h4v1h-4zM25 11h3v1h-3zM4 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM12 12h2v1h-2zM17 12h2v1h-2zM22 12h1v1h-1zM24 12h2v1h-2zM27 12h1v1h-1zM29 12h1v1h-1zM31 12h1v1h-1zM5 13h1v1h-1zM7 13h3v1h-3zM12 13h1v1h-1zM14 13h1v1h-1zM17 13h1v1h-1zM21 13h2v1h-2zM24 13h3v1h-3zM28 13h2v1h-2zM35 13h1v1h-1zM5 14h1v1h-1zM8 14h1v1h-1zM10 14h2v1h-2zM13 14h1v1h-1zM15 14h4v1h-4zM22 14h2v1h-2zM28 14h5v1h-5zM34 14h1v1h-1zM36 14h1v1h-1zM6 15h2v1h-2zM11 15h1v1h-1zM17 15h1v1h-1zM20 15h1v1h-1zM22 15h2v1h-2zM25 15h2v1h-2zM31 15h3v1h-3zM35 15h2v1h-2zM6 16h2v1h-2zM10 16h3v1h-3zM15 16h1v1h-1zM18 16h1v1h-1zM20 16h1v1h-1zM22 16h3v1h-3zM26 16h2v1h-2zM29 16h2v1h-2zM33 16h2v1h-2zM36 16h1v1h-1zM4 17h2v1h-2zM7 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM13 17h1v1h-1zM15 17h1v1h-1zM17 17h3v1h-3zM21 17h2v1h-2zM24 17h2v1h-2zM28 17h1v1h-1zM32 17h2v1h-2zM4 18h1v1h-1zM8 18h3v1h-3zM13 18h1v1h-1zM15 18h1v1h-1zM17 18h1v1h-1zM19 18h3v1h-3zM23 18h1v1h-1zM25 18h1v1h-1zM27 18h7v1h-7zM35 18h1v1h-1zM4 19h2v1h-2zM7 19h1v1h-1zM9 19h1v1h-1zM11 19h4v1h-4zM16 19h2v1h-2zM20 19h2v1h-2zM24 19h7v1h-7zM36 19h1v1h-1zM4 20h3v1h-3zM9 20h2v1h-2zM12 20h1v1h-1zM14 20h4v1h-4zM19 20h2v1h-2zM24 20h2v1h-2zM30 20h1v1h-1zM33 20h4v1h-4zM4 21h2v1h-2zM7 21h1v1h-1zM12 21h1v1h-1zM14 21h2v1h-2zM21 21h2v1h-2zM26 21h2v1h-2zM29 21h2v1h-2zM33 21h1v1h-1zM4 22h1v1h-1zM7 22h1v1h-1zM9 22h2v1h-2zM14 22h1v1h-1zM16 22h1v1h-1zM20 22h2v1h-2zM24 22h2v1h-2zM29 22h3v1h-3zM33 22h4v1h-4zM6 23h1v1h-1zM9 23h1v1h-1zM14 23h3v1h-3zM19 23h2v1h-2zM26 23h4v1h-4zM31 23h2v1h-2zM36 23h1v1h-1zM4 24h3v1h-3zM9 24h4v1h-4zM14 24h6v1h-6zM21 24h1v1h-1zM23 24h2v1h-2zM27 24h1v1h-1zM29 24h1v1h-1zM31 24h1v1h-1zM34 24h3v1h-3zM5 25h1v1h-1zM8 25h2v1h-2zM12 25h1v1h-1zM14 25h1v1h-1zM19 25h1v1h-1zM23 25h1v1h-1zM25 25h1v1h-1zM28 25h2v1h-2zM31 25h1v1h-1zM33 25h1v1h-1zM36 25h1v1h-1zM4 26h3v1h-3zM8 26h1v1h-1zM10 26h2v1h-2zM14 26h1v1h-1zM20 26h1v1h-1zM22 26h2v1h-2zM28 26h1v1h-1zM35 26h2v1h-2zM5 27h4v1h-4zM11 27h1v1h-1zM13 27h1v1h-1zM15 27h2v1h-2zM19 27h1v1h-1zM23 27h4v1h-4zM28 27h2v1h-2zM31 27h3v1h-3zM35 27h2v1h-2zM4 28h1v1h-1zM6 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM16 28h2v1h-2zM21 28h1v1h-1zM25 28h1v1h-1zM28 28h5v1h-5zM34 28h2v1h-2zM14 29h2v1h-2zM19 29h1v1h-1zM21 29h1v1h-1zM23 29h4v1h-4zM28 29h1v1h-1zM32 29h3v1h-3zM4 30h7v1h-7zM13 30h1v1h-1zM16 30h1v1h-1zM18 30h1v1h-1zM20 30h3v1h-3zM26 30h3v1h-3zM30 30h1v1h-1zM32 30h4v1h-4zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM15 31h1v1h-1zM17 31h1v1h-1zM19 31h1v1h-1zM21 31h2v1h-2zM24 31h3v1h-3zM28 31h1v1h-1zM32 31h2v1h-2zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM13 32h2v1h-2zM17 32h1v1h-1zM22 32h3v1h-3zM28 32h6v1h-6zM35 32h2v1h-2zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h4v1h-4zM19 33h2v1h-2zM22 33h2v1h-2zM25 33h2v1h-2zM30 33h3v1h-3zM34 33h2v1h-2zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM13 34h1v1h-1zM16 34h2v1h-2zM19 34h8v1h-8zM29 34h4v1h-4zM36 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h4v1h-4zM18 35h1v1h-1zM21 35h1v1h-1zM23 35h4v1h-4zM28 35h4v1h-4zM4 36h7v1h-7zM12 36h1v1h-1zM15 36h2v1h-2zM19 36h1v1h-1zM23 36h3v1h-3zM28 36h1v1h-1zM31 36h3v1h-3zM35 36h1v1h-1z","address":"3DUX6cKNNXU8qpw1bvxmry4XbpX64paNpBRJh5cELttp"},"evm":{"size":37,"path":"M4 4h7v1h-7zM13 4h1v1h-1zM16 4h1v1h-1zM20 4h2v1h-2zM23 4h1v1h-1zM26 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h4v1h-4zM18 6h1v1h-1zM20 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h3v1h-3zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h1v1h-1zM14 7h6v1h-6zM21 7h1v1h-1zM26 7h1v1h-1zM28 7h3v1h-3zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h2v1h-2zM15 8h1v1h-1zM20 8h1v1h-1zM22 8h3v1h-3zM26 8h1v1h-1zM28 8h3v1h-3zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM19 9h2v1h-2zM22 9h1v1h-1zM24 9h1v1h-1zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h7v1h-7zM12 11h4v1h-4zM19 11h2v1h-2zM23 11h2v1h-2zM4 12h1v1h-1zM6 12h4v1h-4zM15 12h3v1h-3zM19 12h1v1h-1zM21 12h1v1h-1zM24 12h1v1h-1zM26 12h5v1h-5zM4 13h1v1h-1zM6 13h2v1h-2zM11 13h2v1h-2zM14 13h1v1h-1zM16 13h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM22 13h2v1h-2zM25 13h4v1h-4zM32 13h1v1h-1zM5 14h1v1h-1zM7 14h2v1h-2zM10 14h1v1h-1zM14 14h1v1h-1zM18 14h2v1h-2zM21 14h1v1h-1zM25 14h1v1h-1zM30 14h2v1h-2zM6 15h1v1h-1zM8 15h1v1h-1zM12 15h1v1h-1zM15 15h2v1h-2zM18 15h1v1h-1zM20 15h1v1h-1zM22 15h2v1h-2zM25 15h5v1h-5zM4 16h1v1h-1zM6 16h2v1h-2zM9 16h4v1h-4zM14 16h1v1h-1zM16 16h4v1h-4zM21 16h2v1h-2zM24 16h2v1h-2zM27 16h1v1h-1zM30 16h2v1h-2zM4 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM13 17h2v1h-2zM20 17h1v1h-1zM23 17h1v1h-1zM26 17h1v1h-1zM28 17h2v1h-2zM31 17h2v1h-2zM4 18h1v1h-1zM7 18h1v1h-1zM9 18h3v1h-3zM14 18h1v1h-1zM18 18h4v1h-4zM24 18h3v1h-3zM28 18h1v1h-1zM30 18h1v1h-1zM4 19h1v1h-1zM6 19h4v1h-4zM12 19h3v1h-3zM16 19h1v1h-1zM18 19h3v1h-3zM22 19h3v1h-3zM27 19h2v1h-2zM31 19h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h2v1h-2zM13 20h1v1h-1zM17 20h3v1h-3zM21 20h1v1h-1zM24 20h2v1h-2zM29 20h4v1h-4zM4 21h1v1h-1zM6 21h2v1h-2zM9 21h1v1h-1zM11 21h1v1h-1zM20 21h1v1h-1zM22 21h2v1h-2zM26 21h4v1h-4zM32 21h1v1h-1zM4 22h1v1h-1zM9 22h4v1h-4zM14 22h9v1h-9zM25 22h1v1h-1zM28 22h3v1h-3zM4 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM15 23h1v1h-1zM19 23h2v1h-2zM22 23h3v1h-3zM28 23h2v1h-2zM31 23h1v1h-1zM4 24h1v1h-1zM7 24h1v1h-1zM10 24h1v1h-1zM14 24h6v1h-6zM21 24h1v1h-1zM24 24h5v1h-5zM30 24h2v1h-2zM20 25h1v1h-1zM22 25h3v1h-3zM28 25h1v1h-1zM32 25h1v1h-1zM4 26h7v1h-7zM14 26h3v1h-3zM18 26h7v1h-7zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h2v1h-2zM4 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM14 27h2v1h-2zM18 27h2v1h-2zM24 27h1v1h-1zM28 27h1v1h-1zM31 27h2v1h-2zM4 28h1v1h-1zM6 28h3v1h-3zM10 28h1v1h-1zM12 28h1v1h-1zM15 28h2v1h-2zM20 28h3v1h-3zM24 28h9v1h-9zM4 29h1v1h-1zM6 29h3v1h-3zM10 29h1v1h-1zM12 29h3v1h-3zM16 29h2v1h-2zM23 29h3v1h-3zM27 29h1v1h-1zM29 29h1v1h-1zM31 29h2v1h-2zM4 30h1v1h-1zM6 30h3v1h-3zM10 30h1v1h-1zM12 30h2v1h-2zM16 30h1v1h-1zM19 30h1v1h-1zM22 30h2v1h-2zM26 30h1v1h-1zM28 30h1v1h-1zM31 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM13 31h1v1h-1zM16 31h2v1h-2zM20 31h1v1h-1zM23 31h2v1h-2zM27 31h1v1h-1zM31 31h1v1h-1zM4 32h7v1h-7zM12 32h1v1h-1zM15 32h8v1h-8zM26 32h5v1h-5z","address":"0xa2f7b470d6b91776727e9af6bc169eefefcb5efe"},"tron":{"size":37,"path":"M4 4h7v1h-7zM12 4h2v1h-2zM15 4h5v1h-5zM22 4h3v1h-3zM26 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM14 5h2v1h-2zM17 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM15 6h1v1h-1zM20 6h1v1h-1zM22 6h2v1h-2zM26 6h1v1h-1zM28 6h3v1h-3zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM18 7h2v1h-2zM21 7h3v1h-3zM26 7h1v1h-1zM28 7h3v1h-3zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM20 8h4v1h-4zM26 8h1v1h-1zM28 8h3v1h-3zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM16 9h2v1h-2zM19 9h6v1h-6zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h7v1h-7zM12 11h1v1h-1zM14 11h1v1h-1zM16 11h1v1h-1zM19 11h3v1h-3zM24 11h1v1h-1zM4 12h1v1h-1zM6 12h2v1h-2zM9 12h2v1h-2zM13 12h2v1h-2zM17 12h1v1h-1zM19 12h4v1h-4zM24 12h1v1h-1zM26 12h1v1h-1zM29 12h1v1h-1zM31 12h2v1h-2zM5 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM13 13h1v1h-1zM16 13h4v1h-4zM21 13h12v1h-12zM4 14h5v1h-5zM10 14h2v1h-2zM13 14h2v1h-2zM16 14h2v1h-2zM21 14h1v1h-1zM25 14h2v1h-2zM31 14h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM22 15h2v1h-2zM27 15h3v1h-3zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h6v1h-6zM18 16h1v1h-1zM23 16h2v1h-2zM28 16h3v1h-3zM32 16h1v1h-1zM4 17h2v1h-2zM9 17h1v1h-1zM18 17h4v1h-4zM29 17h2v1h-2zM5 18h1v1h-1zM7 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM15 18h1v1h-1zM17 18h1v1h-1zM21 18h1v1h-1zM23 18h4v1h-4zM29 18h1v1h-1zM31 18h2v1h-2zM5 19h1v1h-1zM8 19h1v1h-1zM11 19h1v1h-1zM13 19h2v1h-2zM18 19h2v1h-2zM22 19h1v1h-1zM24 19h1v1h-1zM27 19h3v1h-3zM31 19h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h3v1h-3zM14 20h2v1h-2zM18 20h1v1h-1zM21 20h4v1h-4zM30 20h1v1h-1zM5 21h2v1h-2zM12 21h5v1h-5zM18 21h1v1h-1zM21 21h1v1h-1zM23 21h3v1h-3zM27 21h1v1h-1zM31 21h2v1h-2zM4 22h1v1h-1zM9 22h3v1h-3zM13 22h2v1h-2zM17 22h3v1h-3zM21 22h1v1h-1zM27 22h3v1h-3zM6 23h1v1h-1zM8 23h2v1h-2zM12 23h3v1h-3zM16 23h6v1h-6zM23 23h1v1h-1zM28 23h3v1h-3zM5 24h1v1h-1zM9 24h2v1h-2zM12 24h2v1h-2zM15 24h1v1h-1zM17 24h2v1h-2zM22 24h7v1h-7zM31 24h2v1h-2zM14 25h3v1h-3zM19 25h2v1h-2zM22 25h1v1h-1zM24 25h1v1h-1zM28 25h1v1h-1zM30 25h1v1h-1zM4 26h7v1h-7zM12 26h1v1h-1zM15 26h2v1h-2zM18 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h2v1h-2zM4 27h1v1h-1zM10 27h1v1h-1zM12 27h2v1h-2zM15 27h4v1h-4zM24 27h1v1h-1zM28 27h2v1h-2zM4 28h1v1h-1zM6 28h3v1h-3zM10 28h1v1h-1zM15 28h1v1h-1zM19 28h3v1h-3zM24 28h8v1h-8zM4 29h1v1h-1zM6 29h3v1h-3zM10 29h1v1h-1zM12 29h1v1h-1zM14 29h2v1h-2zM19 29h3v1h-3zM24 29h2v1h-2zM27 29h2v1h-2zM32 29h1v1h-1zM4 30h1v1h-1zM6 30h3v1h-3zM10 30h1v1h-1zM12 30h1v1h-1zM16 30h2v1h-2zM20 30h1v1h-1zM22 30h3v1h-3zM26 30h2v1h-2zM29 30h1v1h-1zM32 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM14 31h1v1h-1zM20 31h1v1h-1zM22 31h1v1h-1zM27 31h1v1h-1zM29 31h1v1h-1zM31 31h1v1h-1zM4 32h7v1h-7zM12 32h3v1h-3zM16 32h2v1h-2zM22 32h7v1h-7zM31 32h1v1h-1z","address":"TPNn4EX8kmTMnE4GHFMYyhg6iBNBdftVAn"}};

  function tr(key, fallback) {
    if (window.FirmshiftI18n && window.FirmshiftI18n.t) {
      var val = window.FirmshiftI18n.t(key);
      if (val && val !== key) return val;
    }
    return fallback;
  }

  /* Theme toggle */
  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { window.localStorage.setItem('firmshift_theme', next); } catch (e) {}
    });
  }

  /* Language selector */
  var langSelect = document.getElementById('lang-select');
  if (langSelect && window.FirmshiftI18n) {
    langSelect.value = window.FirmshiftI18n.getLang();
    langSelect.addEventListener('change', function () {
      window.FirmshiftI18n.setLang(langSelect.value);
    });
  }

  /* At a Glance tabs */
  var wbTabs = document.querySelectorAll('.wb-tab');
  wbTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-wb');
      wbTabs.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.wb-panel').forEach(function (panel) {
        panel.classList.toggle('active', panel.id === 'wb-' + target);
      });
    });
  });

  /* Compatibility & Tier Finder */
  var finderPad = 'g7';
  var finderGoal = 'xbox';
  var finderVerdict = document.getElementById('finder-verdict');
  var finderBadge = document.getElementById('finder-badge');
  var finderHeading = document.getElementById('finder-heading');
  var finderDesc = document.getElementById('finder-desc');
  var finderCta = document.getElementById('finder-cta');

  var VERDICTS = {
    en: {
      x360: { ok: true, badge: 'Supported', title: 'USB Multi-Hub X360 v0.3.0 (Free, GPL-3.0)', desc: 'Runs on Xbox 360 RGH, JTAG, BadUpdate, and ABadAvatar in 1 DashLaunch slot with 48 kHz USB audio and up to 4 Xbox One / Series controllers.', cta: 'View Open-Source Plugin', href: '#opensource' },
      t7wired: { ok: false, badge: 'Not Supported', title: 'Wired-only model is blocked automatically', desc: 'Wired T7, T7 Pro Floral, and T7 Pro W lack 2.4G wireless hardware. Download the free check tool first to confirm safely before buying any license.', cta: 'Download Free ($0)', href: '#download' },
      t7tri_stock: { ok: true, badge: 'Supported', title: 'Firmshift T7 Pro 1.1.0 Free Stock Recovery ($0)', desc: 'Official Controller V1.24 / Receiver V1.11 recovery is completely free with no license key required.', cta: 'Download Free ($0)', href: '#download' },
      t7tri_other: { ok: true, badge: 'Supported', title: 'Firmshift T7 Pro Lifetime ($10 Card / $8 Direct)', desc: 'Unlocks wireless Xbox Series X|S and Xbox One play using your stock 2.4G receiver. Always run the free compatibility check first.', cta: 'Jump to Pricing', href: '#pricing' },
      g7_xbox: { ok: true, badge: 'Supported', title: 'Firmshift G7 Pro Free ($0)', desc: 'Includes Wuchang and ZZZ wireless Xbox editions, free Xbox 360 dongle mode (48 kHz audio), Anti-Pause Lock, and bundled G7Pair 0.4.6.', cta: 'Download Free ($0)', href: '#download' },
      g7_studio: { ok: true, badge: 'Supported', title: 'Firmshift G7 Pro Basic ($4 Card / $3 Direct)', desc: 'Unlocks full 22-button Controller Studio, multi-button combos, Dock Rainbow RGB, Home Ring battery indicator, and 2-device BT swap.', cta: 'Jump to Pricing', href: '#pricing' },
      g7_themes: { ok: true, badge: 'Supported', title: 'Firmshift G7 Pro Everything ($18 Card / $16 Direct)', desc: 'Unlocks all 18 official shell themes, 2.4G wireless Steam Input Gyro, live 1% mod sliders, comfort presets, and .g7pack backups.', cta: 'Jump to Pricing', href: '#pricing' },
      g7_stock: { ok: true, badge: 'Supported', title: 'Firmshift G7 Pro Plus ($12 Card / $10 Direct)', desc: 'Includes original factory stock restore (2.5.1 / 1.5.5), 4 official themes, trigger response mix, sniper shift, and everything in Basic.', cta: 'Jump to Pricing', href: '#pricing' }
    },
    vi: {
      x360: { ok: true, badge: 'Hỗ trợ', title: 'USB Multi-Hub X360 v0.3.0 (Miễn phí, GPL-3.0)', desc: 'Chạy trên Xbox 360 RGH, JTAG, BadUpdate và ABadAvatar chỉ tốn 1 slot DashLaunch, kèm âm thanh USB 48 kHz.', cta: 'Xem plugin mã nguồn mở', href: '#opensource' },
      t7wired: { ok: false, badge: 'Không hỗ trợ', title: 'Bản có dây sẽ được tự động chặn', desc: 'T7, T7 Pro Floral và T7 Pro W không có phần cứng không dây 2.4G. Tải công cụ kiểm tra miễn phí để xác nhận trước khi mua.', cta: 'Tải miễn phí ($0)', href: '#download' },
      t7tri_stock: { ok: true, badge: 'Hỗ trợ', title: 'Firmshift T7 Pro 1.1.0 khôi phục Stock miễn phí ($0)', desc: 'Khôi phục Controller V1.24 / Receiver V1.11 hoàn toàn miễn phí, không cần key.', cta: 'Tải miễn phí ($0)', href: '#download' },
      t7tri_other: { ok: true, badge: 'Hỗ trợ', title: 'Firmshift T7 Pro trọn đời ($10 thẻ / $8 crypto)', desc: 'Mở khóa chơi không dây Xbox Series X|S và Xbox One qua dongle 2.4G zin. Luôn chạy kiểm tra miễn phí trước khi mua.', cta: 'Xem bảng giá', href: '#pricing' },
      g7_xbox: { ok: true, badge: 'Hỗ trợ', title: 'Firmshift G7 Pro miễn phí ($0)', desc: 'Bao gồm Wuchang/ZZZ không dây Xbox, chế độ Xbox 360 (48 kHz), khóa Anti-Pause và G7Pair 0.4.6.', cta: 'Tải miễn phí ($0)', href: '#download' },
      g7_studio: { ok: true, badge: 'Hỗ trợ', title: 'Firmshift G7 Pro Basic ($4 thẻ / $3 crypto)', desc: 'Mở khóa Controller Studio 22 nút, combo nhiều nút, đèn Dock Rainbow RGB và đèn pin vòng Xbox.', cta: 'Xem bảng giá', href: '#pricing' },
      g7_themes: { ok: true, badge: 'Hỗ trợ', title: 'Firmshift G7 Pro Everything ($18 thẻ / $16 crypto)', desc: 'Mở khóa đủ 18 theme vỏ chính hãng, Steam Input Gyro không dây 2.4G và thanh trượt chỉnh mod 1%.', cta: 'Xem bảng giá', href: '#pricing' },
      g7_stock: { ok: true, badge: 'Hỗ trợ', title: 'Firmshift G7 Pro Plus ($12 thẻ / $10 crypto)', desc: 'Bao gồm về firmware Stock gốc (2.5.1 / 1.5.5), 4 theme vỏ, chỉnh cò LT/RT và toàn bộ tính năng Basic.', cta: 'Xem bảng giá', href: '#pricing' }
    },
    ru: {
      x360: { ok: true, badge: 'Поддерживается', title: 'USB Multi-Hub X360 v0.3.0 (Бесплатно, GPL-3.0)', desc: 'Работает на Xbox 360 RGH, JTAG, BadUpdate и ABadAvatar в 1 слоте DashLaunch с аудио USB 48 кГц.', cta: 'Открыть проект GitHub', href: '#opensource' },
      t7wired: { ok: false, badge: 'Не поддерживается', title: 'Проводная версия блокируется автоматически', desc: 'У проводных T7, T7 Pro Floral и T7 Pro W нет модуля 2.4G. Сначала запустите бесплатную проверку.', cta: 'Скачать бесплатно ($0)', href: '#download' },
      t7tri_stock: { ok: true, badge: 'Поддерживается', title: 'Firmshift T7 Pro 1.1.0 сброс на сток ($0)', desc: 'Официальное восстановление V1.24 / V1.11 полностью бесплатно, без ключа.', cta: 'Скачать бесплатно ($0)', href: '#download' },
      t7tri_other: { ok: true, badge: 'Поддерживается', title: 'Firmshift T7 Pro Lifetime ($10 карта / $8 крипто)', desc: 'Открывает беспроводную игру на Xbox Series X|S и Xbox One через штатный донгл 2.4G.', cta: 'К ценам', href: '#pricing' },
      g7_xbox: { ok: true, badge: 'Поддерживается', title: 'Firmshift G7 Pro Free ($0)', desc: 'Включает Wuchang и ZZZ, режим Xbox 360 (48 кГц), Anti-Pause Lock и G7Pair 0.4.6.', cta: 'Скачать бесплатно ($0)', href: '#download' },
      g7_studio: { ok: true, badge: 'Поддерживается', title: 'Firmshift G7 Pro Basic ($4 карта / $3 крипто)', desc: 'Открывает Controller Studio на 22 кнопки, комбо, Dock Rainbow RGB и индикатор батареи.', cta: 'К ценам', href: '#pricing' },
      g7_themes: { ok: true, badge: 'Поддерживается', title: 'Firmshift G7 Pro Everything ($18 карта / $16 крипто)', desc: 'Все 18 официальных тем, Steam Input Gyro по 2.4G, слайдеры 1% и бэкапы .g7pack.', cta: 'К ценам', href: '#pricing' },
      g7_stock: { ok: true, badge: 'Поддерживается', title: 'Firmshift G7 Pro Plus ($12 карта / $10 крипто)', desc: 'Возврат на сток (2.5.1 / 1.5.5), 4 темы, настройка курков и все функции Basic.', cta: 'К ценам', href: '#pricing' }
    }
  };

  function updateFinder() {
    if (!finderVerdict) return;
    var key = 'g7_xbox';
    if (finderPad === 'x360') key = 'x360';
    else if (finderPad === 't7wired') key = 't7wired';
    else if (finderPad === 't7tri') key = (finderGoal === 'stock') ? 't7tri_stock' : 't7tri_other';
    else key = 'g7_' + finderGoal;

    var lang = window.FirmshiftI18n ? window.FirmshiftI18n.getLang() : 'en';
    var pack = VERDICTS[lang] || VERDICTS.en;
    var v = pack[key];

    finderVerdict.classList.toggle('is-warn', !v.ok);
    finderBadge.textContent = v.ok ? tr('finder.status.ok', v.badge) : tr('finder.status.warn', v.badge);
    finderHeading.textContent = v.title;
    finderDesc.textContent = v.desc;
    finderCta.textContent = v.cta;
    finderCta.setAttribute('href', v.href);
  }

  document.querySelectorAll('[data-finder-pad]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      finderPad = btn.getAttribute('data-finder-pad');
      document.querySelectorAll('[data-finder-pad]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      updateFinder();
    });
  });

  document.querySelectorAll('[data-finder-goal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      finderGoal = btn.getAttribute('data-finder-goal');
      document.querySelectorAll('[data-finder-goal]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      updateFinder();
    });
  });

  /* Screenshots Lightbox */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.shot-card'));
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCaption = document.getElementById('lb-caption');
  var lbClose = document.getElementById('lb-close');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var lbIndex = 0;

  function openLightbox(idx) {
    if (!lightbox || !galleryItems.length) return;
    lbIndex = (idx + galleryItems.length) % galleryItems.length;
    var item = galleryItems[lbIndex];
    var img = item.querySelector('img');
    var cap = item.querySelector('figcaption');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = cap ? cap.textContent : '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryItems.forEach(function (item, idx) {
    item.addEventListener('click', function () { openLightbox(idx); });
    item.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { openLightbox(lbIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { openLightbox(lbIndex + 1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (ev) {
      if (ev.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (ev) {
    if (!lightbox || lightbox.hidden) return;
    if (ev.key === 'Escape') closeLightbox();
    else if (ev.key === 'ArrowLeft') openLightbox(lbIndex - 1);
    else if (ev.key === 'ArrowRight') openLightbox(lbIndex + 1);
  });

  /* Render cv2-verified static SVG QR codes */
  function mountQr(slot, key) {
    var d = QR_DATA[key];
    if (!d || !slot) return;
    slot.innerHTML = '<svg class="qr-svg" viewBox="0 0 ' + d.size + ' ' + d.size + '" role="img" aria-label="QR code for ' + key + '">' +
      '<rect width="' + d.size + '" height="' + d.size + '" fill="#ffffff"/>' +
      '<path fill="#0f172a" d="' + d.path + '"/>' +
      '</svg>';
  }

  document.querySelectorAll('.wallet-qr-panel').forEach(function (panel) {
    var key = panel.getAttribute('data-qr-key');
    var slot = panel.querySelector('.qr-slot');
    mountQr(slot, key);
  });

  /* Pricing mode & Direct Crypto helper */
  var currentMode = 'card';
  var selectedAmount = 16;
  var cryptoBox = document.getElementById('direct-crypto');
  var amountBadge = document.getElementById('crypto-amount-badge');
  var modeBtns = document.querySelectorAll('.mode-btn');
  var tierPills = document.querySelectorAll('.tier-pill');
  var walletRows = document.querySelectorAll('.wallet-row');

  function updateQrButtonLabels() {
    document.querySelectorAll('.btn-qr').forEach(function (btn) {
      var panelId = btn.getAttribute('aria-controls');
      var panel = document.getElementById(panelId);
      var isOpen = panel && !panel.hidden;
      btn.textContent = isOpen ? tr('crypto.hideqr', 'Hide QR') : tr('crypto.showqr', 'Show QR');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  function updateCryptoBadge() {
    if (amountBadge) {
      amountBadge.textContent = tr('crypto.selected', 'Selected') + ': $' + selectedAmount + ' USD';
    }
  }

  function selectCryptoTier(tier, scrollToBox) {
    selectedAmount = 16;
    tierPills.forEach(function (pill) {
      var isMatch = pill.getAttribute('data-tier-select') === tier;
      pill.classList.toggle('active', isMatch);
      if (isMatch) {
        selectedAmount = parseFloat(pill.getAttribute('data-amount'));
      }
    });
    updateCryptoBadge();
    walletRows.forEach(function (row) {
      var minAmt = parseFloat(row.getAttribute('data-min'));
      var locked = selectedAmount < minAmt;
      row.classList.toggle('locked', locked);
      var copyBtn = row.querySelector('.btn-copy');
      var qrBtn = row.querySelector('.btn-qr');
      var qrPanel = row.querySelector('.wallet-qr-panel');
      if (copyBtn) copyBtn.disabled = locked;
      if (qrBtn) qrBtn.disabled = locked;
      if (locked && qrPanel) qrPanel.hidden = true;
    });
    updateQrButtonLabels();
    if (scrollToBox && cryptoBox) {
      cryptoBox.classList.add('focused');
      cryptoBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(function () { cryptoBox.classList.remove('focused'); }, 1800);
    }
  }

  document.querySelectorAll('.btn-qr').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      panel.hidden = !panel.hidden;
      updateQrButtonLabels();
    });
  });

  function applyMode(mode) {
    currentMode = mode;
    document.body.classList.toggle('mode-direct', mode === 'direct');
    modeBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-mode') === mode);
    });
    document.querySelectorAll('[data-card][data-direct]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + mode);
    });
    document.querySelectorAll('.buy-btn').forEach(function (btn) {
      if (mode === 'direct') {
        btn.textContent = btn.getAttribute('data-direct-label');
        btn.setAttribute('href', '#direct-crypto');
        btn.removeAttribute('target');
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-direct');
      } else {
        btn.textContent = btn.getAttribute('data-card-label');
        btn.setAttribute('href', btn.getAttribute('data-card-href'));
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
        btn.classList.remove('btn-direct');
        btn.classList.add('btn-primary');
      }
    });
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyMode(btn.getAttribute('data-mode'));
    });
  });

  document.querySelectorAll('.buy-btn').forEach(function (btn) {
    btn.addEventListener('click', function (ev) {
      if (currentMode === 'direct') {
        ev.preventDefault();
        selectCryptoTier(btn.getAttribute('data-tier'), true);
      }
    });
  });

  tierPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      selectCryptoTier(pill.getAttribute('data-tier-select'), false);
    });
  });

  /* Copy buttons */
  document.querySelectorAll('.btn-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      var val = btn.getAttribute('data-copy');
      var origKey = btn.getAttribute('data-i18n');
      var origText = origKey ? tr(origKey, btn.textContent) : btn.textContent;
      function markCopied() {
        btn.textContent = tr('crypto.copied', 'Copied');
        btn.classList.add('copied');
        window.setTimeout(function () {
          btn.textContent = origKey ? tr(origKey, origText) : origText;
          btn.classList.remove('copied');
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(markCopied, markCopied);
      } else {
        var ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        markCopied();
      }
    });
  });

  /* Floating Quick-Jump & Back-to-Top Dock */
  var dock = document.getElementById('quick-dock');
  var dockJumpBtn = document.getElementById('dock-jump-btn');
  var dockMenu = document.getElementById('dock-menu');
  var dockTopBtn = document.getElementById('dock-top-btn');

  function updateDockVisibility() {
    if (!dock) return;
    dock.classList.toggle('visible', window.scrollY > 320);
  }
  window.addEventListener('scroll', updateDockVisibility, { passive: true });
  updateDockVisibility();

  if (dockJumpBtn && dockMenu) {
    dockJumpBtn.addEventListener('click', function () {
      var open = dockMenu.hidden;
      dockMenu.hidden = !open;
      dockJumpBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    dockMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        dockMenu.hidden = true;
        dockJumpBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function (ev) {
      if (dock && !dock.contains(ev.target) && !dockMenu.hidden) {
        dockMenu.hidden = true;
        dockJumpBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (dockTopBtn) {
    dockTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Scroll-spy for header nav + quick-jump menu */
  if (window.IntersectionObserver) {
    var navLinks = document.querySelectorAll('.nav a[href^="#"], .dock-menu a[href^="#"]');
    var sectionIds = ['finder', 'features', 'gallery', 'tester', 'pricing', 'direct-crypto', 'opensource', 'download', 'changelog', 'faq'];
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-28% 0px -58% 0px' });
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  window.FirmshiftApp = {
    refreshI18n: function () {
      updateFinder();
      updateCryptoBadge();
      updateQrButtonLabels();
    }
  };

  if (window.FirmshiftI18n) {
    window.FirmshiftI18n.apply();
  } else {
    updateFinder();
  }
  selectCryptoTier('everything', false);
})();
