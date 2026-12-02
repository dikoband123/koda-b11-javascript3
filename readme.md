```mermaid
  flowchart TD
    START@{ shape: circ, label: "Mulai" }
    INPUT@{ shape: lean-r, label: "celcius, pilihan" }
    PROC1@{ shape: proc, label: "konversiSuhu.fahrenheit = celcius x 1.8 + 32" }
    PROC2@{ shape: proc, label: "konversiSuhu.kelvin = celcius + 273" }
    PROC3@{ shape: proc, label: "konversiSuhu.reamur = 4 / 5 x celcius" }
    IF1@{ shape: diamond, label: "pilihan == \"fahrenheit\"" }
    PROC4@{ shape: proc, label: "pilihan = konversiSuhu.fahrenheit" }
    OUTPUT1@{ shape: lean-r, label: "fahrenheit" }
    IF2@{ shape: diamond, label: "pilihan == \"kelvin\"" }
    PROC5@{ shape: proc, label: "pilihan = konversiSuhu.kelvin" }
    OUTPUT2@{ shape: lean-r, label: "kelvin" }
    IF3@{ shape: diamond, label: "pilihan == \"reamur\"" }
    PROC6@{ shape: proc, label: "pilihan = konversiSuhu.reamur" }
    OUTPUT3@{ shape: lean-r, label: "reamur" }
    OUTPUT4@{ shape: lean-r, label: "\"Inputan anda tidak sesuai!\""}
    STOP@{ shape: dbl-circ, label: "Selesai" }

    START --> INPUT --> PROC1 --> PROC2 --> PROC3 --> IF1 -- iya --> PROC4 --> OUTPUT1 --> STOP

    IF1 -- tidak --> IF2

    IF2 -- iya --> PROC5 --> OUTPUT2 --> STOP
    IF2 -- tidak --> IF3

    IF3 -- iya --> PROC6 --> OUTPUT3 --> STOP
    IF3 -- tidak --> OUTPUT4 --> STOP
```
