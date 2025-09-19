export default async function getUserName () {
    const resp = await fetch("../json/users.json");
    const data = await resp.json();

    return data;
}