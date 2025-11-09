class ConvertidorDivisas {
            constructor() {
                this.tasas = {
                    MXN: { USD: 0.055, EUR: 0.052, JPY: 8.2, MXN: 1 },
                    USD: { MXN: 18.2, EUR: 0.95, JPY: 150, USD: 1 },
                    EUR: { MXN: 19.1, USD: 1.05, JPY: 158, EUR: 1 },
                    JPY: { MXN: 0.12, USD: 0.0066, EUR: 0.0063, JPY: 1 }
                };
            }

            convertir(cantidad, origen, destino) {
                return cantidad * this.tasas[origen][destino];
            }
        }

        document.getElementById('btnConvertir').addEventListener('click', () => {
            const cantidad = parseFloat(document.getElementById('cantidad').value);
            const origen = document.getElementById('monedaOrigen').value;
            const destino = document.getElementById('monedaDestino').value;

            if (isNaN(cantidad) || cantidad <= 0) {
                alert("Ingresa una cantidad válida");
                return;
            }

            const convertidor = new ConvertidorDivisas();
            const resultado = convertidor.convertir(cantidad, origen, destino);

            const simbolos = { MXN: "🇲🇽", USD: "🇺🇸", EUR: "🇪🇺", JPY: "🇯🇵" };
            document.getElementById('resultado').innerHTML = `
        ${simbolos[origen]} ${cantidad.toFixed(2)} = 
        ${simbolos[destino]} ${resultado.toFixed(2)}
      `;
        });