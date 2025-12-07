import { useFrappeAuth, useFrappeGetDoc } from 'frappe-react-sdk'
import Nav from '../../components/common/Nav'
import { Card, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
// import { useEffect } from 'react'



const Profile = () => {
  const { currentUser, isLoading: authloading, error: autherror } = useFrappeAuth()

  // if (authValidate) {
  //   <p>authValidate</p>

  // }
  if (authloading) {
    <p>Loading Auth</p>

  }
  if (autherror) {
    <p>{autherror.message}</p>

  }

  const { data, isLoading: userLoading, error: usererror } = useFrappeGetDoc("User", `${currentUser}`)

  // console.log("userdata:", data);


  // if (userValidate) {
  //   <p>userValidate</p>

  // }

  if (userLoading) {
    <p>Loading user</p>

  }

  if (usererror) {
    <p>{usererror.message}</p>

  }
  if (data) {
    return (
      <>
        <h1 className='text-xl font-bold text-center my-5'>User profile</h1>
        <div className="flex justify-evenly gap-5 flex-wrap ">
          
          <Card className="dark:bg-gray-700 px-10 w-[45%] gap-4 min-w-xs mb-5 text-xl">
            <h3 className='text-center text-xl italic'>User Details</h3>

            {data.user_image ? (
              <Card className='dark:bg-gray-600 p-1'>

                <CardHeader className=' px-2 gap-0'>
                  <CardTitle className=" flex justify-center w-[25%] m-auto ml-4 text-base  font-semibold tabular-nums @[250px]/card:text-3xl">
                    <img src={data.user_image} alt='user image' />
                  </CardTitle>

                </CardHeader>
              </Card>
            )
              :
              null
            }

            <Card className='dark:bg-gray-600 p-1'>
              <CardHeader className='px-2 gap-0'>
                <CardDescription>Name</CardDescription>
                <CardTitle className="ml-4 text-base  font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.name}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className='dark:bg-gray-600 p-1'>
              <CardHeader className='px-2 gap-0'>
                <CardDescription>User Name</CardDescription>
                <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.username}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className='dark:bg-gray-600 p-1'>

              <CardHeader className='px-2 gap-0'>
                <CardDescription>Email Address</CardDescription>
                <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.email}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className='dark:bg-gray-600 p-1'>

              <CardHeader className='px-2 gap-0'>
                <CardDescription>First Name </CardDescription>
                <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.first_name}
                </CardTitle>
              </CardHeader>
            </Card>

            {data.last_name ?
              <Card className='dark:bg-gray-600 p-1'>

                <CardHeader className='px-2 gap-0'>
                  <CardDescription>Last Name </CardDescription>
                  <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                    {data.last_name}
                  </CardTitle>
                </CardHeader>
              </Card>
              :
              null
            }

            <Card className='dark:bg-gray-600 p-1'>

              <CardHeader className='px-2 gap-0'>
                <CardDescription>Full Name </CardDescription>
                <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.full_name}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className='dark:bg-gray-600 p-1'>

              <CardHeader className='px-2 gap-0'>
                <CardDescription>Time zone </CardDescription>
                <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.time_zone}
                </CardTitle>
              </CardHeader>
            </Card>

          </Card>

          <Card className="dark:bg-gray-700 px-10 w-[45%] min-w-xs mb-5">
            <h3 className='text-center text-xl italic'>additional  Information</h3>


            {
              data.gender ?
                <Card className='dark:bg-gray-600 p-1'>

                  <CardHeader className='px-2 gap-0'>
                    <CardDescription>Gender</CardDescription>
                    <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                      {data.gender}
                    </CardTitle>
                  </CardHeader>
                </Card>

                :
                null
            }
            {
              data.birth_date ?
                <Card className='dark:bg-gray-600 p-1'>

                  <CardHeader className='px-2 gap-0'>
                    <CardDescription>Date Of Birth</CardDescription>
                    <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                      {data.birth_date}
                    </CardTitle>
                  </CardHeader>
                </Card>

                :
                null
            }
            {
              data.phone ?
                <Card className='dark:bg-gray-600 p-1'>
                  <CardHeader className='px-2 gap-0'>
                    <CardDescription>Phone Number1</CardDescription>
                    <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                      {data.phone}
                    </CardTitle>
                  </CardHeader>
                </Card>

                :
                null
            }
            {
              data.mobile_no ?
                <Card className='dark:bg-gray-600 p-1'>
                  <CardHeader className='px-2 gap-0'>
                    <CardDescription>Phone Number2</CardDescription>
                    <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                      {data.mobile_no}
                    </CardTitle>
                  </CardHeader>
                </Card>

                :
                null
            }
            {
              data.interest ?
                <Card className='dark:bg-gray-600 '>
                  <CardHeader className='px-2 gap-0'>
                    <CardDescription>interest</CardDescription>
                    {/* {data.interest} */}
                    {data.interest.split("\n").map((line: any , idx:number) => (
                      <CardTitle key={idx} className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                          - {line}

                      </CardTitle>
                    ))}
                  </CardHeader>
                </Card>
                :
                null
            }

            <Card className='dark:bg-gray-600 p-1'>

              <CardHeader className='px-2 gap-0'>
                <CardDescription>Time zone </CardDescription>
                <CardTitle className="ml-4 text-base font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data.time_zone}
                </CardTitle>
              </CardHeader>
            </Card>


          </Card>

        </div>
      </>
    )

  }
}

export default Profile