# Cloud-job rules

## Long runs

Start the preflight with `nohup make preflight > preflight.log 2>&1 &`, note its PID, and poll with `while kill -0 $PID; do sleep 60; done` until it ends.

## GitHub

Push only your own branch.
