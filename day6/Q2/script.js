
 let total = 0;

        function displayInfo() {

            const id = document.getElementById("bookId").value;
            const bookName = document.getElementById("bookName").value;
            const author = document.getElementById("author").value;
            const type = document.getElementById("type").value;
            const price = document.getElementById("price").value;

            
            const row = `<tr>
                <td>${id}</td>
                <td>${bookName}</td>
                <td>${author}</td>
                <td>${type}</td>
                <td>${Number(price).toFixed(2)}</td>
            </tr>`;

            document.getElementById("t_body").innerHTML += row;

            total += Number(price);

            document.getElementById("total").innerText = "₹" + total.toFixed(2);

            document.querySelector("form").reset();
        }