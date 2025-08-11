//Mostrar los álbunes del género Jazz
db.discos.fin({genre: "Jazz"})

//Mostrar los albunes con precio mayor a 50000
db.discos.find({price: {$gt: 50000}})

//Mostrar los albunes que no sean del género "Rock"
db.discos.find({genre: {$ne: "Rock"}})

//Mostrar sku, title y price de los albunes con sotck menor a 5
db.discos.find({stock: {$lt: 5}}, {title: 1, price: 1, _id: 0})

//Eliminar la propiedad available de todos los documentos 
db.discos.updateMany({}, {$unset: {available: ""}})

//Eliminar los tags "nuevo" y "popular" del album con sku M012
db.discos.updateOne({sku: "M012"}, {$pull: {tags: {$in: ["nuevo", "popular"]}}})

//Eliminar album con sku: M043
db.discos.deleteOne({sku: "M043"})

//ELiminar todos los albunes con sotck igual a 0
db.discos.deleteMany({stock:0})