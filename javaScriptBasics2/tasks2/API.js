async function getUsers() {
    try {
        const response = await fetch('')

        if (!response.ok) {
            throw new Error('something went wrong')
        }

        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log('Error', error.message)
    }
}

getUsers()



