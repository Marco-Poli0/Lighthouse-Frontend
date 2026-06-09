export const GenericGetOptions = {
  method: "GET",
  headers: { "Content-Type": "application/json" },
};

export const GenericPostOptions = {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
};

export const GenericPatchOptions = (body: string) => ({
  method: "PATCH",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: body,
});
