db.runCommand({
    collMod: 'nonfiction',
    validator:{
        $jsonSchema:{
            required:['name' , 'price' , 'author'],
            properties:{
                name:{
                    bsonType:'string',
                    description:'must be a string and required'
                },
                price:{
                    bsonType:'number',
                    description:'must be a string and required'
                }, 
                author:{
                    bsonType:'string' , 
                    description:'must be a string and required',
                    items:{
                        bsonType:'object',
                        required:['name' , 'email'],
                        properties:{
                            name:{
                                bsonType:'string'
                            },
                            email:{
                                bsonType:'string'
                            }
                        }
                    }
                }
            }
        }
    },
    validationAction : 'error'
})