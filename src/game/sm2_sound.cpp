// Spider-Man 2 (default.xbe SHA-1 853bcb25...): fungsi DirectSound yang tidak dikenali xbe_symbols.
// Semuanya pintu IDirectSound3DBuffer_* yang menuju kode voice Xbox asli. Buffer suara buatan host tidak punya
// struktur voice itu, jadi kode aslinya menulis lewat pointer NULL. Parameternya diabaikan: kembalikan DS_OK dan
// buang alamat kembali + argumen, sesuai "ret N" di kode aslinya.
#include "cpu/x86_ops.h"

#define SM2_IGNORE(fn, argBytes)       \
    X86_FUNC(fn) {                     \
        (void)base;                    \
        ctx.eax = 0;                   \
        ctx.esp += 4 + (argBytes);     \
    }

SM2_IGNORE(sub_004392B2, 0x08)
SM2_IGNORE(sub_004392B7, 0x08)
SM2_IGNORE(sub_004392BC, 0x0C)  // -> 0x438C16
SM2_IGNORE(sub_004392C1, 0x0C)  // -> 0x438D4E (crash pertama)
SM2_IGNORE(sub_004392C6, 0x10)  // -> 0x438D81 (crash kedua)
