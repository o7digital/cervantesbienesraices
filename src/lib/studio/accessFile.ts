/** Read the two credential fields from the French or Spanish access note in the browser. */
export function readAccessFile(content: string) {
  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/);
  function field(label: RegExp) {
    const index = lines.findIndex((line) => label.test(line));
    if (index === -1) return "";
    const match = lines[index].match(label);
    const inline = match?.[1] || "";
    // Notes use either a single separator space or a separate line for the value.
    return inline.trim() ? inline.replace(/^ /, "") : lines[index + 1] || "";
  }
  const email = field(
    /^(?:email|adresse email(?:\s+—[^:]*)?|correo electrónico)\s*:(.*)$/i,
  )
    .trim()
    .toLowerCase();
  const password = field(
    /^(?:mot de passe(?:\s+—[^:]*)?|contraseña(?: inicial)?)\s*:(.*)$/i,
  );
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !password ||
    password.length > 1000
  )
    throw new Error(
      "Selecciona el archivo de acceso que te entregó el administrador.",
    );
  return { email, password };
}
