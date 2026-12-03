# dashboard_race

## Part 2 Predictions
| **Route**   | **My prediction** | **Run 1** | **Run 2** | **Run 3** |
|-------------|-------------------|-----------|-----------|-----------|
| /sequential | 3500 ms           | 3518 ms   | 3524 ms   | 3516 ms   |
| /parallel   | 1500 ms           | 1503 ms   | 1507 ms   | 1509 ms   |

## Part 3
When one of the sources fail on a parallel load, a ```Service unavailable``` error is shown to the user. This is because the dataService throws an error when testing a fail and there isn't any middleware to catch it currently.

## Decision Log

### Entry 1
For the main server, I would use parallel loading because it's fast. The alternative was sequential loading, and I rejected it because it took double the time than parallel. I checked this by running a [response timer](#part-2-predictions) on both methods.


### Entry 2
In both routes of the app I wrapped the whole data collection and render in a try/catch because I only wanted errors to throw on required panels. The alternative was wrapping only the data, and I rejected it because it would fail on optional panels. I checked this by testing the website with each panel failing.


### Entry 3
I made the upcoming tab critical because the main purpose of the app is to view upcoming releases.


## Reflection

### R1
Using the sequential approach would be right for loading different pages of data. An example would be pagination in my API.

### R2
One failure affected all panels because they all threw errors which would make the promise fail and throw an error. I fixed by making an optional function for the exceptions.