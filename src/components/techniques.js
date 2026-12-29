export function generateNumSeq() {
    let result = "";
    let nums = "1234567890";

    let count = Math.floor(Math.random() * (5 - 1 + 1)) + 1;

    for (let i = 0; i < count; i++) {
        result += nums.charAt(Math.floor(Math.random() * (9 - 0 + 1)) + 0);
    }

    return result;
}

export function maskVowels(str) {
    const vowels = "aeiou";
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str.charAt(i))) {
            result += "x";
        } else {
            result += str.charAt(i);
        }
    }

    return result;
}

export function removeVowels(str) {
    const vowels = "aeiou";
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str.charAt(i))) {
            continue;
        } else {
            result += str.charAt(i);
        }
    }

    return result;
}

export function prefixSuffix(str) {
    const prefix = [
        "its",
        "lil",
        "itz",
        "your",
        "ur",
        "yours",
        "urz",
        "pvt",
        "im",
        "iam",
        "mr",
        "miss",
        ".",
        "its.",
        "itz.",
        "your.",
        "ur.",
        "yours.",
        "urz.",
        "pvt.",
        "mr.",
        "miss.",
        "iam.",
        "im.",
        "lil.",
    ];

    const suffix = [
        "x",
        "xx",
        "xxx",
        "ix",
        "xo",
        "xoxo",
        "zzz",
        "luv",
        "vibes",
        "era",
        "core",
        "verse",
        "world",
        "zone",
        "land",
        "here",
        "again",
        "only",
        "irl",
        "fr",
        "jpg",
        "png",
        "exe",
        "mp3",
        "wav",
        ".x",
        ".xx",
        ".xo",
        ".luv",
        ".era",
        ".core",
        ".verse",
        ".world",
        ".irl",
        ".jpg",
        ".png",
        ".exe",
        ".mp3",
        ".wav",
    ];

    if (Math.floor(Math.random() * (1 - 0 + 1)) + 0) {
        str = prefix[Math.floor(Math.random() * (prefix.length - 1 - 0 + 1)) + 0] + str;
    }

    if (Math.floor(Math.random() * (1 - 0 + 1)) + 0) {
        str += suffix[Math.floor(Math.random() * (suffix.length - 1 - 0 + 1)) + 0];
    }

    return str;
}

