import { requestJSON } from "./api.js";
const API_HOST = "jsonplaceholder" + ".typicode.com";
const base = "https://" + API_HOST + "/posts";
const headers = { "Content-Type": "application/json" };
const post = { title: "Demo", body: "Text", userId: 1 };

export async function demoHttpMethods() {
    console.log("GET:", await requestJSON(base + "/1"));
    for (const method of ["POST", "PUT", "PATCH"]) {
        const url = method === "POST" ? base : base + "/1";
        const body = method === "PATCH" ? { title: "New" } : post;
        console.log(method + ":", await requestJSON(url, {
            method,
            headers,
            body: JSON.stringify(body)
        }));
    }
    console.log("DELETE:", await requestJSON(base + "/1", { method: "DELETE" }));
}

