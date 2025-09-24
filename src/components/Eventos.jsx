function Eventos(){

    function mostrarMensaje(){
        alert('HOLA DESDE REACT')
        console.log('HOLA DESDE REACT')
    }

    function tomarDatos(e){
        console.log(e.target.value)
    }

    function enviarDatos(){
        alert('los datos fueron enviados')
    }

    function pasarMouse(){
        console.log('usted paso el mouse por el h2')
    }
    function colorRojo(){
        alert('color rojo')
        console.log('rojo')
    }
    function colorVerde(){
        alert('color verde')
        console.log('verde')
    }
    function colorAzul(){
        alert('color azul')
        console.log('azul')
    }
    function clickSimple(){
        alert('click simple')
        console.log('click simple')
    }
    function clickDoble(){
        alert('click doble')
        console.log('click doble')
    }


    return(
        <div>
           <h2>Eventos en react</h2>
           <p>Evento click</p>
           <button onClick={mostrarMensaje}>Cuidado!</button>

           <p>Evento onChange</p>
           <input type="text" placeholder="Escribi tu nombre" onChange={tomarDatos} />


           <p>Evento Submit</p>
           <form onSubmit={enviarDatos}>
                <input type="email" placeholder="ingrese email" />
                <button type="submit">Enviar</button>
           </form>

           <p>Evento Mouse Over</p>

           <h1 onMouseOver={pasarMouse}>pasa el mouse</h1>
           <button onClick={colorRojo}>ROJO</button>
            <button onClick={colorVerde}>VERDE</button>
            <button onClick={colorAzul}>AZUL</button>

            <button onClick={clickSimple} onDoubleClick={clickDoble}>Click!</button>
        </div>

    )
}

export default Eventos