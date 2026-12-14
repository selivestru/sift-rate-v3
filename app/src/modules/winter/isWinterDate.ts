export const isWinterDate = (date: Date) => {
  const month = date.getMonth()
  return month === 11 || month === 0 || (month === 1 && date.getDate() <= 28)
}
