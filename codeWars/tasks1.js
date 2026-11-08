/*Convert a Boolean to a String

Implement a function which convert the given boolean value into its string representation.*/


const boolean = (value) => {
    return String(boolean)
}

console.log(boolean(true))

const boolenToString = (value) => {
    return boolean.toString()
} 

console.log(boolean(false))

/*
Keep up the hoop

Alex just got a new hula hoop, he loves it but feels discouraged because his little brother is better than him.

Write a program where Alex can input (n) how many times the hoop goes round and it will return him an encouraging message:

If Alex gets 10 or more hoops, return the string "Great, now move on to tricks".
If he doesn't get 10 hoops, return the string "Keep at it until you get it".*/


const hoop = (times) => {
    if (times >= 10) {
    console.log('Great job')
    } else {
        console.log('Keep on going')
}
}

hoop(11)


/*Century From Year
Introduction
The first century spans from the year 1 up to and including the year 100, the second century - from the year 101 up to and including the year 200, etc.

Task
Given a year, return the century it is in.

Examples
1705 --> 18
1900 --> 19
1601 --> 17
2000 --> 20
2742 --> 28*/

function century (year) {
    return Math.ceil(century / 100)
    
}

console.log(century(1200))
