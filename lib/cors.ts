export function cors(h: Headers) {
    h.set(
        "Access-Control-Allow-Origin",
        "*"
    );
    h.set(
        "Access-Control-Allow-Headers",
        "*"
    );
    h.set(
        "Access-Control-Allow-Methods",
        "*"
    );
}
