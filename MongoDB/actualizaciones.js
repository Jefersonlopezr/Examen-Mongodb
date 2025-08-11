//Agregar a todos los albunes available y origin
db.discos.updateMany(
    {},
    {$set: {available: true, origin: "Importado"}}
)

//Album con sku: M034: actualizar stock a 15
db.discos.updateOne(
    {sku: "M034"},
    {$set: {stock: 15}}
)

//Album con sky M018: cambial el country de label a Colombia
db.discos.updateOne(
    {sku: "M018"},
    {$set: {"label.country": "Colombia"}}
)

//Album con sku: M059: Agregar un nuevo tag "oferta"
db.discos.updateOne(
    {sku: "M059"},
    {$push: {tags: "oferta"}}
)

//Album con sku M012: Agregar dos nuevos tags "nuevo" y "popoular"
db.discos.updateOne(
    {sky: "M012"},
    {$push: {tags: {$each: ["nuevo", "popular"]}}}
)

//Album titulado "Thriller" cambiar el price a 80000
db.discos.updateOne(
    {title: Thriller},
    {$set :{ prince: 80000}}
)

//Renombrar la propiedad origin a import_type
db.discos.updateMany(
    {},
    {$rename: {origin: "import_type"}}
)

//Cambiar el import_type a "Nacional" para los albunes cuyo sello discográfico sea "Colombia"
db.discos.updateMany(
    {label.country: "Colombia"},
    {$set: {import_type: "Nacional"}}
)