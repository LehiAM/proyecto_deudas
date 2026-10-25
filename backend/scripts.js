//TODO primer formulario para agregar nueva deuda

$(document).ready(function(){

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
            },
            error: function(xhr){
                //alert("Error")
                console.log("Aquí")
                console.log(xhr.status);
                console.log(xhr.responseURL);
                console.log(xhr.responseText);
            }
        });
    }); //? ESTE YA FUNCIONA, YA SOLO HAY QUE CONECTAR A BDD
    //TODO HAY QUE REVISAR EL SERVER JS, SU FUNCIÓN
});




//TODO continuar con conectar el primer formulario