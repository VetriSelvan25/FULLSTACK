console.log("Task-1");
let arr=[10,20,30,40,50];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
 
console.log("Task-2");
let arr1=[10,20,30,40,50];
let sum=0;
for(let i=0;i<arr1.length;i++){
    sum+=arr1[i];   
}
console.log(sum);

console.log("Task-3");
let arr2=[10,20,30,40,50];
for(let i=0;i<arr2.length;i++){
    if(arr2[i]%2==0){
        console.log(arr2[i]);
    }
}       

console.log("Task-4");
let num=[5, 12, 8, 20, 10]
let count=0;
for(let i=0;i<num.length;i++){
    if(num[i]>10){
        count++;
    }
}  
console.log(count);

console.log("Task-5");
let dob=[2, 4, 6]
for(let i=0;i<dob.length;i++){
  dob[i]=dob[i]*2; 
}
console.log(dob);

console.log("Task-6")

let arr4=[5,-2,0,8,-4,0]
let positiveCount=0
let negativeCount=0
let zeroCount=0
for(let i=0;i<arr4.length;i++)
{
    if(arr4[i]>0){
        positiveCount++
    }
    else if(arr4[i]<0){
        negativeCount++
    }
    else{
        zeroCount++
    }

}
console.log("Positive Count : ",positiveCount ,"Negative Count : " ,negativeCount , "ZeroCount : ",zeroCount)

console.log("Task 7")

let arr5=[10,15,20,25,30,35,40,45,50]
let oddarr=[]
let j=0
for(let i=0;i<arr5.length;i++)
{
    if(arr5[i]%2!==0){
        oddarr[j++]=arr5[i]
    }
}
console.log(oddarr)

console.log("Task 8")
let index = [10, 20, 30, 20, 40]
let missing=-1
for(let i=index.length-1;i>=0;i--){
    if(index[i]===20){
        missing=i
        break
    }
}
console.log(missing);

console.log("Task-9");
let arr6=[10, 20, 30, 40]
let copy =[]
for(let i=arr6.length-1;i>=0;i--){
    copy[copy.length]=arr[i]
}
console.log(copy);


console.log("Task 10")

const arr7=[8,3,1,1,2,5]
for(let i=0;i<arr7.length;i++){
    for(let j=i+1;j<arr7.length;j++){
        if(arr7[i]===arr7[j])
        {
            for(let k=j;k<arr7.length-1;k++){
                arr7[k]=arr7[k+1]
            }
             arr7.length--
        j--
        }
       
    }
}
for(let i=0;i<arr7.length;i++){
    for(let j=i+1;j<arr7.length;j++){
        if(arr7[i]<arr7[j]){
            let temp=arr7[i]
            arr7[i]=arr7[j]
            arr7[j]=temp
        }
    }
}
console.log(arr7[arr7.length-2])