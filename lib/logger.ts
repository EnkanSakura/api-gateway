export function log(
    req: Request,
    target: string,
    ms: number
) {
    console.log(
        JSON.stringify({
            method: req.method,
            target,
            duration: ms
        })
    );
}
