create database hospital;
use hospital;

 create table patient(
 p_id int primary key  auto_increment,
 p_name varchar(25),
 p_age int,
 p_city varchar(25),
 p_num int
 
 
 );
 
 
 

 create table pt_backup(
 bkup_id int primary key auto_increment,
 bkup_name varchar(25),
 bkup_age int,
 bkup_city varchar(25),
 bkup_num int
 
 
 
 );
 
 delimiter ##
 create trigger trg_patient 
 after insert on patient 
 for each row 
 begin 
 
 insert into pt_backup(bkup_name,bkup_age) values (new.p_name,new.p_age);
 
 end ##
 delimiter ;
 
 
  insert into patient (p_name,p_age,p_city,p_num) values ("Meena",67,"Chennai",5448549);
 