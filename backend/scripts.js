//TODO primer formulario para agregar nueva deuda

$(document).ready(function(){

    console.log("El document.ready se ejecutó");
    cargarDeudas();


    //?Esta fución AJAX es para agregar deudas que el usuario agregue
    $('#form_ndeuda').on('submit', function(e){
        e.preventDefault(); //Para evitar que la página se recarge

        console.log("Se ejecutó");

        //Tenemos que obtener los datos del formulario
        const datosFormulario = {
            nombre_deuda: $('#nd').val(),
            monto_deuda: $('#mdeuda').val(),
            nombre_acreedor: $('#acreed').val()
            //Claro, la fecha no va a faltar
        };
        

        //Ahora, enviar  petición POST al servidor Express
        console.log("Voy a ejecutar");
        $.ajax({ //deudas
            //url: '/api/deudas',
            url: 'http://localhost:3000/api/deudas',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(datosFormulario),
            success: function(response){
                alert("Agregado correctamente")
                console.log("funcionó alv")
                console.log(datosFormulario);
                $('#form_ndeuda')[0].reset(); //limpiamos los datos del formulario después de agregar
                cargarDeudas();

            },
            error: function(xhr){
                //alert("Error")
                console.log("Aquí")
                console.log(xhr.status);
                console.log(xhr.responseURL);
                console.log(xhr.responseText);
            }
        });

        
    }); 
});


function cargarDeudas(){

    console.log("Te vas a ejecutar o nel?");
        $.ajax({
            url: 'http://localhost:3000/api/deudas',
            type: 'GET',
            success: function(datos){
                /* console.log("Te vas a ejecutar alv?");
                console.log("result"); */
                //TODO Vamos a mostrar aquí los datos de la tabla 'usuarios'
                //TODO Si la tabla está vacía, mostrará el mensaje por default "no hay deudas"
                //TODO si no, lo elimina y reemplaza por la tabla
                if (datos.length > 0){
                    $('#display_deudas').empty();
                    datos.forEach(function(fila){
                        //! .html() reemplaza el contenido
                        //! .append() agrega a contenido ya existente
                        $('#display_deudas').append(
                            `<p>Descripción: ${fila.descripcion} - Monto: ${fila.monto_deuda} - 
                            Debe a: ${fila.acreedor} - Fecha: ${fila.fecha} - </p>`
                        );
                        $('#display_deudas').append(
                            '<button class="ver_detalles" data-id="${fila.id}">Ver detalles</button>'
                        );
                    })
                    
                }else { //if (datos.length === 0)
                    $('#display_deudas').html(
                        '<h2>No hay deudas aún. ¡Registra tu primera deuda!</h2> <b> <button>Agregar deuda</button>'
                        
                    );
                }
            },
            error: function(xhr, status, error){
                //*Aquí estamos obteniendo información
                //*sobre posibles problemas 
                console.log("Ups");
                console.log(xhr.status);
                console.log(xhr.responseText);
                console.log("Estado", status);
                console.log("Error: ", error);
            }
        });

}

//TODO Función para módulo "ver más detalles" de cada deuda
$(function(){
    $(document).on("click", ".ver_detalles", function(){
        $(".detalles_deuda").toggleClass("d-none");
    });
});

//TODO continuar con conectar el primer formulario