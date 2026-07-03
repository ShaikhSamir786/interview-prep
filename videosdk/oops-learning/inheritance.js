const users = {
    name: 'John',
    age: 30
}

const Teacher = {
    makevideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TeacherSupport = {
    makeAssignment: ' JS Assignment',
    fullTime: true
    __proto__: Teacher
}

// Inheritance
TeacherSupport.__proto__ = TeachingSupport
Teacher.__proto__ = users

// modern syntax
Object.setPrototypeOf(TeacherSupport, TeachingSupport)
Object.setPrototypeOf(Teacher, users)


