const mysql= require('mysql2/promise')
const dotenv= require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
    
})


// user management
async function getAllUsers(){
    try{
        const[rows]= await db.execute ("select * from users")
        return rows
    }
    catch(err){
        console.log("ERROR:", err)
    }
}

async function getUserById(userId) {
    try{
        const sql="select * from users where user_id= ?"
        const [rows]= await db.execute(sql,[userId])
        return rows[0] || null
    }
    catch (err){
        console.log("error:",err)
        throw err
    }
}

async function getUserByEmail(email) {
    try{
        const sql="select *from users where email=?"
        const [rows]= await db.execute(sql,[email])
        return rows[0] || null
    }
     catch (err){
        console.log("error:",err)
        throw err
    }
    
}

async function createUser(name, email, password, phone,designation, role) {
    try{
        const sql= "insert into users(name, email, password, phone,designation, role) value(?,?,?,?,?,?)"
        const[result]= await db.execute(sql,[name, email, password, phone,designation, role])
        return result.insertId
    }  
    catch (err){
        console.log("error:",err)
        throw err
    } 
}

    async function updateUser(userId, name, phone, designation) {
    try{
        const sql= `update users set name = ?, phone = ?, designation = ?
                WHERE user_id = ?`
        const[result]= await db.execute(sql,[name, phone,designation, userId])
        return result.affectedRows
    }  
    catch (err){
        console.log("error:",err)
        throw err
    } 
    
}

async function updateUserStatus(user_Id,status) {
    try{
        const sql="update users set status=? where user_Id=?"
        const[result]= await db.execute(sql,[status,user_Id])
        return result.affectedRows
    }
    catch (err){
        console.log("error:",err)
        throw err
    } 
    
}

async function deleteUser(user_Id) {
    try{
        const sql= "delete from users where user_Id=?"
        const[result]= await db.execute(sql,[user_Id])
        return result.affectedRows

    }
    catch (err){
        console.log("error:",err)
        throw err
    }
    
}

// course management

async function  getAllCourses() {
    try{
    const[rows]= await db.execute ("select * from courses")
        return rows
    }
    catch(err){
        console.log("ERROR:", err)
    }
}

async function getCourseById(course_id) {
    try{
        const sql="select * from courses where course_id = ?"
        const [rows]= await db.execute(sql,[course_id ])
        return rows[0] || null
    }
    catch (err){
        console.log("error:",err)
        throw err
    
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `insert into courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            courseName, description, startDate, endDate, totalPlannedHours
        ])

        return result.insertId
    }
    catch (err) {
        console.log("error:", err)
        throw err
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET course_name = ?, description = ?, start_date = ?,
        end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`

        const [result] = await db.execute(sql,
            [courseName, description, startDate, endDate, totalPlannedHours, courseId])

        return result.affectedRows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}


async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}


// module management

async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules"
        const [result] = await db.execute(sql)
        return result
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result[0]
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseId])
        return result
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`

        const [result] = await db.execute(sql,
            [courseId, moduleName, description, plannedHours])

        return result.insertId
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function updateModule(module_id, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`

        const [result] = await db.execute(sql,
            [moduleName, description, plannedHours, module_id])

        return result.affectedRows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function updateModuleStatus(module_id, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [status, module_id])
        return result.affectedRows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}

async function deleteModule(module_id) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [result] = await db.execute(sql, [module_id])
        return result.affectedRows
    }
    catch (err) {
        console.log("ERROR:", err)
        throw err
    }
}


async function main() {
    try{
        //const users= await getAllUsers()
        //console.log(users)
       // const user= await getUserById(6)
        //console.log(user)
        //const user= await getUserByEmail("sneha@gmail.com")
        //console.log(user)

        //const user= await createUser('snehal','snehal@gmail.com','snehal123',1234567898,'Software Developer', 'admin')

        //const user= await updateUser(7,'neha',3456789012,'MERN Trainer')

        //const user= await updateUserStatus(7,'inactive')

        //const user= await deleteUser(7)
        //console.log(user)

        //-------course------

        //const courses= await getAllCourses()

        //const courses= await getCourseById(6)

        /*const course= await createCourse('React Development',
    'Frontend development using React.js, components, hooks and routing',
    '2027-01-01',
    '2027-03-31',
    100.00)
        console.log(course)*/

        //const course= await updateCourse(1, 'MERN Stack Development','Full stack web development','2026-12-01', '2027-03-31', 200)
        //console.log(course)

        //const updatedCourseStatus = await updateCourseStatus(1, 'active')
        // console.log(updatedCourseStatus)

        //const deletedCourse = await deleteCourse(6)
        //console.log(deletedCourse)

        // module management

        //const modules = await getAllModules()
        //console.log(modules)

        //const module = await getModuleById(1)
        //console.log(module)

        //const module = await getModuleById(1)
        //console.log(module)

        //const courseModules = await getModulesByCourse(1)
        //console.log(courseModules)

        //const newModuleId = await createModule( 1,"React.js","Frontend development using React",30)
       // console.log("Inserted Module ID:", newModuleId)

       //const updatedRows = await updateModule(15,"React.js Basics","Introduction to React.js",35)
        //console.log(updatedRows)

        //const status = await updateModuleStatus(15, 'in_progress')
        //console.log(status)

        const deletedModule = await deleteModule(15)
        console.log(deletedModule)

    }
    catch(err){
        console.log("ERROR:", err) 
    }
    finally{
        await db.end()
    }

}

main()