const mysql2=require('mysql2');
const connection=mysql2.createConnection
(
    {
        host:'localhost',
        user:'root',
        password:'12Ds1234',
        database:'college'
    }
)

connection.connect(function(err)
{
    if(err) throw err;
    return;
}
)
console.log(`connection succesful`);


connection.query("select*from employee",function(error,results,feilds)
{
    if (error) throw error;
    console.log(results);

    connection.end();
})


