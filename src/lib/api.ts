export type Casa = {
  id: string;
  endereco: string;
  numero: string;
};

export type CasaInput = Omit<Casa, "id">;

const BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://6b10a26c1d9340df4e95d4b5.mockapi.io"
).replace(/\/$/, "");
const RESOURCE = "casa";

async function request<T>(path = "", init?: RequestInit): Promise<T> {
  if (!BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL não configurada (veja .env.example).");
  }
  const res = await fetch(`${BASE_URL}/${RESOURCE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Erro na API (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const casaApi = {
  list: () => request<Casa[]>(),
  create: (data: CasaInput) =>
    request<Casa>("", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: CasaInput) =>
    request<Casa>(`/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id: string) => request<Casa>(`/${id}`, { method: "DELETE" }),
};
