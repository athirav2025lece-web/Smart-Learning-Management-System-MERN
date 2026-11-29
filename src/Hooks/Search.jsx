
export const searchItems = (items, searchText, field) => {
    return items.filter((item) =>
        item[field]
            ?.toLowerCase()
            .includes(searchText.toLowerCase())
    );
};
