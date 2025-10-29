const carrito = {

    items: [],
     agregarItem: function (nombre, precio) {
        console.log("Crea un nuevo objeto");
        let existe = false;

        this.items.forEach((producto) => {
            if (nombre === producto.nombre) {
                producto.cantidad += 1;
                existe = true;
            }
        });

        if (!existe) {
            this.items.push({ nombre: nombre, precio: precio,  cantidad: 1 });
        }
    },

    calcularTotal: function(){
        let total = 0;

        this.items.forEach((producto) =>{
            total += producto.precio * producto.cantidad;
        });
        return `El total es ${total}`;
    },

    vaciarCarrito: function(){
        this.items = [];
    },

    eliminarItem: function(nombre){
        let nuevaLista = []

        this.items.forEach(function(producto){
            if (producto.nombre != nombre){
                nuevaLista.push(producto);
            }
        });
        this.items = nuevaLista;
    }
}

carrito.agregarItem("pan", 2500);
carrito.agregarItem("pan", 2500);
carrito.agregarItem("Leche", 3500);

console.log(carrito.items);

console.log(carrito.calcularTotal());

carrito.eliminarItem('pan');
console.log(carrito.items);
console.log(carrito.calcularTotal());

carrito.vaciarCarrito();
console.log(carrito.items);

