async function getData() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        const data = await response.json();

        document.getElementById("result").innerHTML =
            data.title;

    }

    catch(error) {

        document.getElementById("result").innerHTML =
            "Error fetching data";

    }

}
async function createData() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: "New Post",
                    body: "Testing CRUD API",
                    userId: 1
                })
            }
        );

        const data = await response.json();

        document.getElementById("result").innerHTML =
            "Post Created Successfully ✅";

    }

    catch(error) {

        document.getElementById("result").innerHTML =
            "Error Creating Post ❌";

    }

}
async function updateData() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    id: 1,
                    title: "Updated Post",
                    body: "This post has been updated",
                    userId: 1
                })
            }
        );

        const data = await response.json();

        document.getElementById("result").innerHTML =
            "Post Updated Successfully ✅";

    }

    catch(error) {

        document.getElementById("result").innerHTML =
            "Error updating post ❌";

    }

}
async function deleteData() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "DELETE"
            }
        );

        document.getElementById("result").innerHTML =
            "Post Deleted Successfully ✅";

    }

    catch(error) {

        document.getElementById("result").innerHTML =
            "Error deleting post ❌";

    }

}

