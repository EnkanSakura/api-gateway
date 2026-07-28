export async function verify(req: Request) {

    const key = req.headers.get("x-api-key");

    if (!key)
        return false;

    return key === process.env.API_KEY;
}
