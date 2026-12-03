/*In ts, access modifiers are used to control where a class property or method can be accessed.
There are three main access modifiers:
public, private and protected.
public:
public members can be accessed anywhere. It is the default modifier.
private:
It can be accessed only inside the same class.
protected:
It can be accessed -
inside the parent class and inside the child class.

*/
console.log("******public***********")
class Student{  
    public name: string = "Anasooya";

    public display(): void{
        console.log(this.name);
    }
}
let st = new Student();
console.log(st.name);
st.display();
console.log("******private***********")
class Bank{
    private balance: number = 7000;
    showBalance(): void{
        console.log(this.balance);
    }
}
let bnk = new Bank();
bnk.showBalance();
//console.log(bnk.balance); not possible since private
console.log("******protected***********")
class Animal{
    protected name: string = "puppy";
    displayName(): void{
        console.log(this.name);
    }
}
class Dog extends Animal{
    showName() : void{
        console.log(this.name);
    }
}
let dg = new Dog();
dg.showName();