 class CalculadoraIMC {
            calcular(peso, altura) {
                return peso / (altura * altura);
            }

            obtenerCategoria(imc) {
                if (imc < 18.5) return { texto: "Bajo peso" };
                else if (imc < 25) return { texto: "Normal" };
                else if (imc < 30) return { texto: "Sobrepeso" };
                else return { texto: "Obesidad" };
            }
        }

        document.getElementById('btnCalcular').addEventListener('click', () => {
            const peso = parseFloat(document.getElementById('peso').value);
            const altura = parseFloat(document.getElementById('altura').value);

            if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                alert("Ingresa valores válidos");
                return;
            }

            const imcCalc = new CalculadoraIMC();
            const imc = imcCalc.calcular(peso, altura);
            const categoria = imcCalc.obtenerCategoria(imc);

            document.getElementById('resultado').innerHTML = `
        Tu IMC es: ${imc.toFixed(2)} <br>
        Categoría: <b>${categoria.texto}</b><br>
        
      `;
        });