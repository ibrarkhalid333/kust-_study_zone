export async function wordsCount (data){
    return data.split(/\S+/).length-1;
};