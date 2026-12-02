```mermaid
  flowchart TD
    A@{ shape: circ, label: "Mulai" }
    B@{ shape: lean-r, label: "celcius" }
    C@{ shape: proc, label: "fahrenheit = celsius x 1.8 + 32" }
    D@{ shape: proc, label: "kelvin = celsius + 273" }
    E@{ shape: proc, label: "reamur = 4 / 5 x celsius" }
    F@{ shape: lean-r, label: "fahrenheit" }
    G@{ shape: lean-r, label: "kelvin" }
    H@{ shape: lean-r, label: "reamur" }
    I@{ shape: dbl-circ, label: "Selesai" }

    A --> B --> C --> D --> E --> F --> G --> H --> I
```
