// const {ImageKit}=require("@imagekit/nodejs");

// const imagekit=new ImageKit({
//     privateKey:process.env.IMAGEKIT_RRIVATE_KEY,
// })


// async function uploadFile(buffer)   {

//     console.log(buffer);
    
//     const result= await imagekit.files.upload({
//         file:buffer.toString("base64"),
//         fileName:"image.jpg"
//     })

//     return result;
 
    
// }

// module.exports=uploadFile;



const { ImageKit } = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_RRIVATE_KEY
});

async function uploadFile(buffer) {

    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    });

    console.log("IMAGEKIT RESULT:", result);

    return result;
}

module.exports = uploadFile;