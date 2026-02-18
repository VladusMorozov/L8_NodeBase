async function fetchData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    }

    try {
        const res = await fetch(url)
        result.data = await res.json()
    } catch (err) {
        result.error = err
    } finally {
        result.isLoading = false
    }

    return result
}

module.exports = fetchData