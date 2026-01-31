#users

##Table
`users`

##columns
|Column   |Type   |Constraints      |
|--------|-------|---------------|
|id      |UUID    |PRIMARY KEY      |
|name    |TEXT     |NOT NULL         |
|email    |TEXT    |NOT NULL         |
|role    |TEXT    |NOT NULL,CHECK IN(customer,driver,owner)|
|created_at  |TIMESTAMPTZ |DEFAULT NOW()
|updated_at  |TIMESTAMPTZ  |DEFAULT NOW()


##Constraints 
-`email`unique
-`role`restricted values

##Relationships
-One-to-many:`users`-trips`(as customer/driver)
-One-to-many:`users`-`vehicles`(as owner)