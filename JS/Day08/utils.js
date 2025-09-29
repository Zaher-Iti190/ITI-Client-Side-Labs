// 1. Create a module file called 'utils.js' that exports a function named 'greetUser' which takes a name parameter and returns "Hello, [name]!". 
// Then import and use this function in another file.


export function greetUser(name){
    return `Hello, ${name}!`
}

export  class DataFetcher{
    constructor(url){
        this.url = url
    }
    async getUser(id){
        try{
            const response = await fetch(this.url)
            if (response.status == 200){
                const result = await response.json()
                 for(let i=0; i< result.length; i++){
                     console.log(`res: ${result[i]}`)
                }
            }
            else{
                console.log("An error occurred")
            }
        }
        catch(error){
            console.log(`An error occurred-> ${error}`)
        }    
    }
}