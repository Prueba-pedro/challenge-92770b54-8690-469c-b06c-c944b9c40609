const idempotencyKeys: { [key: string]: boolean } = {};

export const check = (key: string) => {
  return idempotencyKeys[key] === true;
}

export const save = (key: string) => {
  idempotencyKeys[key] = true;
}