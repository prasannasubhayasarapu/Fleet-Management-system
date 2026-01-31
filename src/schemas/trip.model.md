#trips

##Table
`trips`

##columns
|Column   |Type   |Constraints      |
|--------|-------|---------------|
|id      |UUID    |PRIMARYKEY DEFAULT uuid_generate_v4()|
|  customer_id |UUID |NOT NULL, FOREIGN KEY- `users(id)`|
|driver_id |UUID |NOT NULL, FOREIGN KEY- `vehicles(id)`, 
 | start_lat| NUMERIC(10,8)| NOT NULL,
  |start_ing |NUMERIC(10,8) |NOT NULL,
  |end_lat |NUMERIC(10,8),
  |end_ing |NUMERIC(10,8),
  |distance_km |DECIMAL(6,2) |DEFAULT `0`,
  |rate_per_km |DECIMAL(5,2) |NOT NULL,
  |trip_cost |DECIMAL(10,2),
  |Is_completed| BOOLEAN |DEFAULT `false`,
  |created_at |TIMESTAMPTZ| DEFAULT `NOW()`,
  |updated_at |TIMESTAMPTZ |DEFAULT `NOW()`


##Constraints 
-`distance_km`>0.
-`rate_per_km`>0.
-`trip_cost` is computed as"`dstance_km* rate_per_km` when trip ends

##Relationships
-**Belongs to**:
-`users`(as`customer`,via `customer_id`)
-`users`(as `driver`),via `driver_id`
