export const usernameRegex = /^[a-z0-9_.]+$/
export const allowedSpecialCharacters = "!@#$%^&*?+-"
export const passwordRegex = new RegExp(String.raw`^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?\d)(?=.*?[${allowedSpecialCharacters}])[A-Za-z\d${allowedSpecialCharacters}]{8,100}$`)
