const BASE_URL = process.env.NEXT_PUBLIC_FAKESTORE_API_BASE_URL;

function get<T>(url: string): Promise<T> {
  return fetch(`${BASE_URL}/${url}`).then((res) => res.json()) as Promise<T>;
}

function put<T, K>(url: string, data: T): Promise<K> {
  return fetch(`${BASE_URL}/${url}`, {
    method: "POST",
    body: JSON.stringify(data),
  }).then((res) => res.json()) as Promise<K>;
}

function deleteApi<T>(url: string): Promise<T> {
  return fetch(`${BASE_URL}/${url}`, {
    method: "DELETE",
  }).then((res) => res.json()) as Promise<T>;
}

function patch<T, K>(url: string, data: T): Promise<K> {
  return fetch(`${BASE_URL}/${url}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  }).then((res) => res.json()) as Promise<K>;
}

export const Api = {
  get,
  put,
  delete: deleteApi,
  patch,
};
