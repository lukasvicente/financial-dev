export const formatDate = (value: Date) => {

    const formatDate = new Date(value)
    const resultFormatDate = new Intl.DateTimeFormat('pt-BR', {timeZone: 'UTC'}).format(formatDate);

    return resultFormatDate;
}