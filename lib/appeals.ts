// Decided appeals shown on /appeals/. Client names are left out on purpose.
export type Appeal = {
  county: string
  number: string
  cite: string
  type: string
  result: string
  url: string
}

export const counselOfRecord: Appeal[] = [
  {"county": "Medina", "number": "2025CA0071-M", "cite": "2026-Ohio-5117", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-5117.pdf"},
  {"county": "Medina", "number": "2025CA0068-M", "cite": "2026-Ohio-4419", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-4419.pdf"},
  {"county": "Wayne", "number": "25AP0017", "cite": "2026-Ohio-3849", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-3849.pdf"},
  {"county": "Medina", "number": "2025CA0061-M", "cite": "2026-Ohio-3847", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-3847.pdf"},
  {"county": "Wayne", "number": "25AP0025", "cite": "2026-Ohio-3786", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-3786.pdf"},
  {"county": "Wayne", "number": "25AP0046", "cite": "2026-Ohio-3144", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-3144.pdf"},
  {"county": "Medina", "number": "2025CA0029-M", "cite": "2026-Ohio-2489", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-2489.pdf"},
  {"county": "Wayne", "number": "25AP0027", "cite": "2026-Ohio-1100", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-1100.pdf"},
  {"county": "Medina", "number": "2025CA0025-M", "cite": "2026-Ohio-704", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-704.pdf"},
  {"county": "Wayne", "number": "25AP0024", "cite": "2026-Ohio-703", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-703.pdf"},
  {"county": "Wayne", "number": "25AP0021", "cite": "2026-Ohio-699", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-699.pdf"},
  {"county": "Wayne", "number": "25AP0015", "cite": "2026-Ohio-615", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-615.pdf"},
  {"county": "Wayne", "number": "25AP0003, 25AP0004, 25AP0005", "cite": "2026-Ohio-612", "type": "Juvenile", "result": "Affirmed (one of three appeals dismissed)", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-612.pdf"},
  {"county": "Wayne", "number": "25AP0029", "cite": "2026-Ohio-611", "type": "Juvenile", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2026/2026-Ohio-611.pdf"},
  {"county": "Wayne", "number": "24AP0020", "cite": "2025-Ohio-5847", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-5847.pdf"},
  {"county": "Medina", "number": "2024CA0079-M", "cite": "2025-Ohio-5359", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-5359.pdf"},
  {"county": "Wayne", "number": "25AP0018", "cite": "2025-Ohio-5090", "type": "Juvenile", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-5090.pdf"},
  {"county": "Lorain", "number": "23CA011955", "cite": "2025-Ohio-5084", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-5084.pdf"},
  {"county": "Wayne", "number": "24AP0032", "cite": "2025-Ohio-3186", "type": "Juvenile", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-3186.pdf"},
  {"county": "Medina", "number": "2024CA0096-M", "cite": "2025-Ohio-2480", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-2480.pdf"},
  {"county": "Medina", "number": "2024CA0080-M", "cite": "2025-Ohio-1136", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-1136.pdf"},
  {"county": "Wayne", "number": "2024AP0005", "cite": "2025-Ohio-595", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2025/2025-Ohio-595.pdf"},
  {"county": "Medina", "number": "2024CA0010-M", "cite": "2024-Ohio-6065", "type": "Criminal", "result": "Partial dismissal upheld (State's appeal)", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-6065.pdf"},
  {"county": "Medina", "number": "22CA0003-M", "cite": "2024-Ohio-5152", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-5152.pdf"},
  {"county": "Medina", "number": "2024CA0026-M", "cite": "2024-Ohio-5048", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-5048.pdf"},
  {"county": "Medina", "number": "2024CA0006-M", "cite": "2024-Ohio-3226", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-3226.pdf"},
  {"county": "Wayne", "number": "24AP0001", "cite": "2024-Ohio-2762", "type": "Adoption", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-2762.pdf"},
  {"county": "Wayne", "number": "23AP0016, 23AP0017", "cite": "2024-Ohio-1723", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-1723.pdf"},
  {"county": "Medina", "number": "2023CA0016-M", "cite": "2024-Ohio-116", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2024/2024-Ohio-116.pdf"},
  {"county": "Medina", "number": "23CA0007-M", "cite": "2023-Ohio-4463", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-4463.pdf"},
  {"county": "Medina", "number": "23CA0025-M", "cite": "2023-Ohio-4301", "type": "Juvenile", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-4301.pdf"},
  {"county": "Medina", "number": "21CA0048-M", "cite": "2023-Ohio-3743", "type": "Criminal", "result": "Sentence reversed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-3743.pdf"},
  {"county": "Medina", "number": "22CA0039-M", "cite": "2023-Ohio-2636", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-2636.pdf"},
  {"county": "Medina", "number": "22CA0068-M", "cite": "2023-Ohio-2340", "type": "Family", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-2340.pdf"},
  {"county": "Medina", "number": "21CA0064-M to 21CA0067-M", "cite": "2023-Ohio-1931", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-1931.pdf"},
  {"county": "Medina", "number": "22CA0022-M", "cite": "2023-Ohio-1073", "type": "Criminal", "result": "Reversed in part, affirmed in part", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-1073.pdf"},
  {"county": "Medina", "number": "22CA0035-M", "cite": "2023-Ohio-986", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-986.pdf"},
  {"county": "Medina", "number": "22CA0041-M", "cite": "2023-Ohio-750", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2023/2023-Ohio-750.pdf"},
  {"county": "Wayne", "number": "22AP0002, 22AP0003", "cite": "2022-Ohio-1633", "type": "Juvenile", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2022/2022-Ohio-1633.pdf"},
  {"county": "Wayne", "number": "19AP0043", "cite": "2021-Ohio-1763", "type": "Criminal", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2021/2021-Ohio-1763.pdf"},
  {"county": "Wayne", "number": "19AP0040", "cite": "2020-Ohio-6989", "type": "Criminal", "result": "Reversed; conviction vacated", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2020/2020-Ohio-6989.pdf"},
  {"county": "Wayne", "number": "20AP0002", "cite": "2020-Ohio-3139", "type": "Juvenile", "result": "Affirmed", "url": "https://www.supremecourt.ohio.gov/rod/docs/pdf/9/2020/2020-Ohio-3139.pdf"},
]
